package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.Wishlist;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AddToWishlist", urlPatterns = {"/AddToWishlist"})
public class AddToWishlist extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        Customer customer = (Customer) request.getSession().getAttribute("customer");
        String prId = request.getParameter("prId");

        if (customer == null) {
            responseObject.addProperty("message", "Please sign in for add products to the wishlist");
        } else if (!Util.isInteger(prId)) {
            responseObject.addProperty("message", "Invalid product");
        } else {
            Session s = HibernateUtil.getSessionFactory().openSession();
            Transaction tr = s.beginTransaction();

            try {
                Product product = (Product) s.get(Product.class, Integer.valueOf(prId));

                Criteria c = s.createCriteria(Wishlist.class);
                c.add(Restrictions.eq("customer", customer));
                c.add(Restrictions.eq("product", product));

                Wishlist wishlist = (Wishlist) c.uniqueResult();

                if (wishlist == null) {
                    // ADD
                    Wishlist w = new Wishlist();
                    w.setCustomer(customer);
                    w.setProduct(product);
                    w.setCreatedAt(new Date());
                    s.save(w);

                    responseObject.addProperty("action", "added");
                    responseObject.addProperty("message", "Added to wishlist");
                } else {
                    // REMOVE
                    s.delete(wishlist);
                    responseObject.addProperty("action", "removed");
                    responseObject.addProperty("message", "Removed from wishlist");
                }

                tr.commit();
                responseObject.addProperty("status", true);

            } catch (Exception e) {
                tr.rollback();
                responseObject.addProperty("message", "Something went wrong");
            } finally {
                s.close();
            }
        }
        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);

    }

}
