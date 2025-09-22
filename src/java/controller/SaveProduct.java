package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Admin;
import hibernate.Category;
import hibernate.Customization;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.Status;
import hibernate.SubCategory;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@MultipartConfig
@WebServlet(name = "SaveProduct", urlPatterns = {"/SaveProduct"})
public class SaveProduct extends HttpServlet {

    private static final int PENDING_STAUTUS_ID = 1;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        String categoryId = request.getParameter("categoryId");
        String subCategoryId = request.getParameter("subCategoryId");
        String title = request.getParameter("title");
        String description = request.getParameter("description");
        String customizationId = request.getParameter("customizationId");
        String price = request.getParameter("price");
        String qty = request.getParameter("qty");

        Part part1 = request.getPart("image1");
        Part part2 = request.getPart("image2");
        Part part3 = request.getPart("image3");

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        //validation
        if (request.getSession().getAttribute("user") == null) {
            responseObject.addProperty("message", "Please sign in!");
        } else if (!Util.isInteger(categoryId)) {
            responseObject.addProperty("message", "Invalid Category!");
        } else if (Integer.parseInt(categoryId) == 0) {
            responseObject.addProperty("message", "Please select a Category!");
        } else if (!Util.isInteger(subCategoryId)) {
            responseObject.addProperty("message", "Invalid Sub Category!");
        } else if (Integer.parseInt(subCategoryId) == 0) {
            responseObject.addProperty("message", "Please select a Sub Category!");
        } else if (title.isEmpty()) {
            responseObject.addProperty("message", "Product title can not be empty");
        } else if (description.isEmpty()) {
            responseObject.addProperty("message", "Product description can not be empty");
        } else if (!Util.isInteger(customizationId)) {
            responseObject.addProperty("message", "Invalid customization");
        } else if (Integer.parseInt(customizationId) == 0) {
            responseObject.addProperty("message", "Please select a valid customization");
        } else if (!Util.isDouble(price)) {
            responseObject.addProperty("message", "Invalid price");
        } else if (Double.parseDouble(price) <= 0) {
            responseObject.addProperty("message", "Price must be greater than 0");
        } else if (!Util.isInteger(qty)) {
            responseObject.addProperty("message", "Invalid quantity");
        } else if (Integer.parseInt(qty) <= 0) {
            responseObject.addProperty("message", "Quantity must be greater than 0");
        } else if (part1.getSubmittedFileName() == null) {
            responseObject.addProperty("message", "Product image one is required");
        } else {

            Category category = (Category) s.get(Category.class, Integer.valueOf(categoryId));
            if (category == null) {
                responseObject.addProperty("message", "Please select a valid Category!");
            } else {

                SubCategory subCategory = (SubCategory) s.get(SubCategory.class, Integer.parseInt(subCategoryId));
                if (subCategory == null) {
                    responseObject.addProperty("message", "Please select a valid Sub Category!");
                } else {
                    if (subCategory.getCategory().getId() != category.getId()) {
                        responseObject.addProperty("message", "Please select a suitable Sub Category!");
                    } else {
                        Customization customization = (Customization) s.get(Customization.class, Integer.valueOf(customizationId));
                        if (customization == null) {
                            responseObject.addProperty("message", "Please select a valid Customization!");
                        } else {

                            Product p = new Product();
                            p.setSubCategory(subCategory);
                            p.setTitle(title);
                            p.setDescription(description);
                            p.setCustomization(customization);
                            p.setPrice(Double.parseDouble(price));
                            p.setQty(Integer.parseInt(qty));

                            Status status = (Status) s.get(Status.class, SaveProduct.PENDING_STAUTUS_ID);
                            p.setStatus(status);
                            p.setCreatedAt(new Date());

                            int id = (int) s.save(p);
                            s.beginTransaction().commit();
                            s.close();

                            //image uploading
                            String appPath = getServletContext().getRealPath(""); //Full path of the Web Pages folder

                            String newPath = appPath.replace("build" + File.separator + "web", "web" + File.separator + "product-images");

                            File productFolder = new File(newPath, String.valueOf(id));
                            productFolder.mkdir();

                            File file1 = new File(productFolder, "image1.png");
                            Files.copy(part1.getInputStream(), file1.toPath(), StandardCopyOption.REPLACE_EXISTING);

                            
                            if (part2.getSubmittedFileName() != null) {
                                File file2 = new File(productFolder, "image2.png");
                                Files.copy(part2.getInputStream(), file2.toPath(), StandardCopyOption.REPLACE_EXISTING);
                            }

                            if (part3.getSubmittedFileName() != null) {
                                File file3 = new File(productFolder, "image3.png");
                                Files.copy(part3.getInputStream(), file3.toPath(), StandardCopyOption.REPLACE_EXISTING);
                            }
                            
                            //image uploading

                            responseObject.addProperty("status", true);
                        }
                    }
                }
            }
        }

        //send response
        Gson gson = new Gson();
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));
        //send response

    }

}
