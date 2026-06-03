package controller;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import hibernate.Category;
import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.SubCategory;
import hibernate.Wishlist;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadSingleProduct", urlPatterns = {"/LoadSingleProduct"})
public class LoadSingleProduct extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        String productId = request.getParameter("id");
        if (Util.isInteger(productId)) {
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            try {
                Product product = (Product) s.get(Product.class, Integer.valueOf(productId));
                if (product.getStatus().getValue().equals("Active")) {

                    String productImagePath = getServletContext().getRealPath("/product-images/" + product.getId());
                    File productImageFolder = new File(productImagePath);

                    JsonArray imageArray = new JsonArray();

                    if (productImageFolder.exists() && productImageFolder.isDirectory()) {
                        File[] files = productImageFolder.listFiles();
                        if (files != null) {
                            for (File file : files) {
                                if (file.isFile() && (file.getName().endsWith(".jpg") || file.getName().endsWith(".png"))) {
                                    imageArray.add("product-images/" + product.getId() + "/" + file.getName());
                                }
                            }
                        }
                    }

                    responseObject.add("images", imageArray);

                    Customer customer = (Customer) request.getSession().getAttribute("customer");

                    boolean isInWishlist = false;

                    if (customer != null) {
                        Criteria cw = s.createCriteria(Wishlist.class);
                        cw.add(Restrictions.eq("customer", customer));
                        cw.add(Restrictions.eq("product", product));

                        if (!cw.list().isEmpty()) {
                            isInWishlist = true;
                        }
                    }

                    responseObject.addProperty("isInWishlist", isInWishlist);

                    // similer-product-data
                    Criteria c1 = s.createCriteria(SubCategory.class);
                    c1.add(Restrictions.eq("category", product.getSubCategory().getCategory()));
                    List<SubCategory> subCategorylList = c1.list();

                    Criteria c2 = s.createCriteria(Product.class);
                    c2.add(Restrictions.in("subCategory", subCategorylList));
                    c2.add(Restrictions.ne("id", product.getId()));
                    c2.setMaxResults(6);
                    List<Product> productList = c2.list();

//                    for (Product pr : productList) {
//                        pr.getUser().setEmail(null);
//                        pr.getUser().setPassword(null);
//                        pr.getUser().setVerification(null);
//                        pr.getUser().setId(-1);
//                        pr.getUser().setCreated_at(null);
//                    }
                    // similer-product-data-end
                    responseObject.add("product", gson.toJsonTree(product));
                    responseObject.add("productList", gson.toJsonTree(productList));
                    responseObject.addProperty("status", true);
                } else {
                    responseObject.addProperty("message", "Product Not Found!");
                }
            } catch (Exception e) {
                responseObject.addProperty("message", "Product Not Found!");
            }
        }

        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

}
