package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Wishlist;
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
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "WishlistItems", urlPatterns = {"/WishlistItems"})
public class WishlistItems extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        Customer customer = (Customer) request.getSession().getAttribute("customer");

        if (customer != null) { //DB WishList Items
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Criteria c1 = s.createCriteria(Wishlist.class);
            c1.add(Restrictions.eq("customer", customer));
            List<Wishlist> wishlist_List = c1.list();
            if (wishlist_List.isEmpty()) {
                responseObject.addProperty("message", "Your wishlist is empty...");
            } else {
                for (Wishlist wishlist : wishlist_List) {
                    wishlist.setCustomer(null);
                }
                responseObject.addProperty("status", true);
//                responseObject.addProperty("message", "Wishlist items successfully loded");
                responseObject.add("wishlistItems", gson.toJsonTree(wishlist_List));
//                responseObject.addProperty("shippingCost", shippingCost);
            }
            s.close();

        } else {
            responseObject.addProperty("message", "Please login to view your wishlist");
        }
        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        Customer customer = (Customer) request.getSession().getAttribute("customer");
        String wishlistId = request.getParameter("wishlistId");

        if (customer == null) {
            responseObject.addProperty("message", "Please login");
        } else if (!Util.isInteger(wishlistId)) {
            responseObject.addProperty("message", "Invalid wishlist id");
        } else {
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Transaction tr = s.beginTransaction();

            Wishlist wishlist = (Wishlist) s.get(Wishlist.class, Integer.parseInt(wishlistId));

            if (wishlist != null && wishlist.getCustomer().getId() == customer.getId()) {
                s.delete(wishlist);
                tr.commit();
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Wishlist item removed");
            } else {
                responseObject.addProperty("message", "Wishlist item not found");
            }
            s.close();
        }
        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

}
