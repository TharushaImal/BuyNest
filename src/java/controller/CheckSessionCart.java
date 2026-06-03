package controller;

import hibernate.Cart;
import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Product;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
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

@WebServlet(name = "CheckSessionCart", urlPatterns = {"/CheckSessionCart"})
public class CheckSessionCart extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        
        Customer customer = (Customer) request.getSession().getAttribute("customer");
        Map<Integer, Integer> sessionCarts = (Map<Integer, Integer>) request.getSession().getAttribute("sessionCart");

        if (customer == null || sessionCarts == null || sessionCarts.isEmpty()) {
            return;
        }

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Transaction tr = s.beginTransaction();

        try {
            for (Map.Entry<Integer, Integer> entry : sessionCarts.entrySet()) {
                
                int productId = entry.getKey();
                int qty = entry.getValue();
    
                Product product = (Product) s.get(Product.class, productId);

                Criteria c1 = s.createCriteria(Cart.class);
                c1.add(Restrictions.eq("customer", customer));
//            c1.add(Restrictions.eq("product", sessionCart.getProduct()));
                c1.add(Restrictions.eq("product", product));

                Cart dbCart = (Cart) c1.uniqueResult();

                if (dbCart == null) {
                    Cart newCart = new Cart();
                    newCart.setCustomer(customer);
                    newCart.setProduct(product);
                    newCart.setQty(qty);
                    s.save(newCart);
                } else {
                    int newQty = dbCart.getQty() + qty;
                    if (newQty <= product.getQty()) {
                        dbCart.setQty(newQty);
                        s.update(dbCart);
                    }
                }
//            if (c1.list().isEmpty()) { // product not available in same product id
//                sessionCart.setCustomer(customer); // HttpSession User
//                s.save(sessionCart);
//                tr.commit();
//            } else {
//                Cart dbCart = (Cart) c1.uniqueResult();
//                int newQty = sessionCart.getQty() + dbCart.getQty();
//                if (newQty <= product.getQty()) {
//                    dbCart.setQty(newQty);
//                    dbCart.setCustomer(customer);
//                    s.update(dbCart);
//                    tr.commit();
//                }
////                        responseObject.addProperty("message", "OOPS... Insufficient Prodcut quantity!!!");
//            }
            }
            tr.commit();
            request.getSession().removeAttribute("sessionCart");

        } catch (Exception e) {
            tr.rollback();
            e.printStackTrace();
        } finally {
            s.close();
        }
    }
}
