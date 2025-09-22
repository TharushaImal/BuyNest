package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.Province;
import hibernate.Status;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;

@WebServlet(name = "ProductListing", urlPatterns = {"/ProductListing"})
public class ProductListing extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        Criteria c1 = s.createCriteria(Product.class);
        List<Product> productList = c1.list();

        Criteria c2 = s.createCriteria(Status.class);
        List<Status> statusList = c2.list();

        Gson gson = new Gson();

        responseObject.add("productList", gson.toJsonTree(productList));
        responseObject.add("statusList", gson.toJsonTree(statusList));

        responseObject.addProperty("status", true);
//        System.out.println(responseObject);
        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
        s.close();
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject productStatusData = gson.fromJson(request.getReader(), JsonObject.class);

        int productId = productStatusData.get("productId").getAsInt();
        int statusId = productStatusData.get("statusId").getAsInt();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Transaction tx = s.beginTransaction();

        Product product = (Product) s.get(Product.class, productId);
        Status status = (Status) s.get(Status.class, statusId);

        if (product != null && status != null) {
            product.setStatus(status);
            s.update(product);
            tx.commit();
        }

        s.close();
        responseObject.addProperty("message", "Status updated successfully");

        responseObject.addProperty("status", true);
        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
    }
}
