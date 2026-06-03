package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Cart;
import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Product;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "CartItems", urlPatterns = {"/CartItems"})
public class CartItems extends HttpServlet {

    private static final double DEFAULT_SHIPPING_COST = 250.00;

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        double shippingCost = DEFAULT_SHIPPING_COST;

        Customer customer = (Customer) request.getSession().getAttribute("customer");
        if (customer != null) { //DB CartItems
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Criteria c1 = s.createCriteria(Cart.class);
            c1.add(Restrictions.eq("customer", customer));
            List<Cart> cartList = c1.list();
            if (cartList.isEmpty()) {
                responseObject.addProperty("message", "Your cart is empty...");
            } else {
                for (Cart cart : cartList) {
                    cart.setCustomer(null);
                }
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Cart items successfully loded");
                responseObject.add("cartItems", gson.toJsonTree(cartList));
                responseObject.addProperty("shippingCost", shippingCost);
            }
            s.close();

        } else {//sessionCart
            Map<Integer, Integer> sessionCarts = (Map<Integer, Integer>) request.getSession().getAttribute("sessionCart");
            if (sessionCarts != null && !sessionCarts.isEmpty()) {

                Session s = HibernateUtil.getSessionFactory().openSession();
                List<Cart> cartList = new ArrayList<>();

                responseObject.addProperty("message", "Your cart is empty!");

                for (Map.Entry<Integer, Integer> entry : sessionCarts.entrySet()) {
                    Product product = (Product) s.get(Product.class, entry.getKey());

                    if (product != null) {
                        Cart tempCart = new Cart();
                        tempCart.setId(product.getId()); // use productId as identifier
                        tempCart.setProduct(product);
                        tempCart.setQty(entry.getValue());
                        tempCart.setCustomer(null);

                        cartList.add(tempCart);
                    }
                }
                s.close();
                
                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Cart items successfully loded");
                responseObject.add("cartItems", gson.toJsonTree(cartList));
                responseObject.addProperty("shippingCost", shippingCost);

            } else {
                responseObject.addProperty("message", "Your cart is empty!");
            }
        }
        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject json = gson.fromJson(request.getReader(), JsonObject.class);

        int cartId = json.get("cartId").getAsInt();
        int qty = json.get("qty").getAsInt();

        Customer customer = (Customer) request.getSession().getAttribute("customer");

        if (customer != null) {
            //===========DB cart===========
            Session s = HibernateUtil.getSessionFactory().openSession();
            Transaction tx = s.beginTransaction();

            Cart cart = (Cart) s.get(Cart.class, cartId);
            if (cart != null && qty > 0) {
                cart.setQty(qty);
                s.update(cart);
            }

            tx.commit();
            s.close();
        } else {
            //===========Session cart===========
            Map<Integer, Integer> sessionCart = (Map<Integer, Integer>) request.getSession().getAttribute("sessionCart");

            if (sessionCart != null && sessionCart.containsKey(cartId)) {
                sessionCart.put(cartId, qty);
                request.getSession().setAttribute("sessionCart", sessionCart);
            }
        }

    }

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        int cartId = Integer.parseInt(request.getParameter("cartId"));

        Customer customer = (Customer) request.getSession().getAttribute("customer");

        if (customer != null) {
            //===========DB cart============
            Session s = HibernateUtil.getSessionFactory().openSession();
            Transaction tx = s.beginTransaction();

            Cart cart = (Cart) s.get(Cart.class, cartId);
            if (cart != null) {
                s.delete(cart);
            }

            tx.commit();
            s.close();
        } else {
            //==========Session cart===========
            Map<Integer, Integer> sessionCart = (Map<Integer, Integer>) request.getSession().getAttribute("sessionCart");

            if (sessionCart != null) {
                sessionCart.remove(cartId);
                request.getSession().setAttribute("sessionCart", sessionCart);
            }
        }
    }

}
