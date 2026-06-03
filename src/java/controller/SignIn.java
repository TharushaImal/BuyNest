package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Admin;
import hibernate.Cart;
import hibernate.Customer;
import hibernate.HibernateUtil;
import hibernate.Product;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Map;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "SignIn", urlPatterns = {"/SignIn"})
public class SignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject signIn = gson.fromJson(request.getReader(), JsonObject.class);

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        String email = signIn.get("email").getAsString();
        String password = signIn.get("password").getAsString();

        System.out.println(email);
        System.out.println(password);

        if (email.isEmpty()) {
            responseObject.addProperty("message", "Email cannot be empty!");
        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", "Not a valid Email!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", "Password can not be empty!");
        } else {

            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();

            Criteria a1 = s.createCriteria(Admin.class);

            Criterion art1 = Restrictions.eq("email", email);
            Criterion art2 = Restrictions.eq("password", password);

            a1.add(art1);
            a1.add(art2);

            if (!a1.list().isEmpty()) {

                Admin admin = (Admin) a1.list().get(0);
                HttpSession ses = request.getSession();

                ses.removeAttribute("customer");
                ses.setAttribute("admin", admin);

                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "admin");

            } else {

                Criteria c1 = s.createCriteria(Customer.class);

                Criterion crt1 = Restrictions.eq("email", email);
                Criterion crt2 = Restrictions.eq("password", password);

                c1.add(crt1);
                c1.add(crt2);

                if (c1.list().isEmpty()) {
                    responseObject.addProperty("message", "Invalid credentials!");
                } else {
                    Customer customer = (Customer) c1.list().get(0);
                    HttpSession ses = request.getSession();

                    ses.removeAttribute("admin");

                    if (!customer.getVerification().equals("Verified")) {

                        ses.setAttribute("email", email);
                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "1");

                    } else {
                        ses.setAttribute("customer", customer);

                        Map<Integer, Integer> sessionCart = (Map<Integer, Integer>) ses.getAttribute("sessionCart");

                        if (sessionCart != null && !sessionCart.isEmpty()) {

                            Session hibernateSession = HibernateUtil.getSessionFactory().openSession();
                            Transaction tx = hibernateSession.beginTransaction();

                            for (Map.Entry<Integer, Integer> entry : sessionCart.entrySet()) {

                                int productId = entry.getKey();
                                int qty = entry.getValue();

                                Product product = (Product) hibernateSession.get(Product.class, productId);

                                if (product != null) {

                                    Criteria c = hibernateSession.createCriteria(Cart.class);
                                    c.add(Restrictions.eq("customer", customer));
                                    c.add(Restrictions.eq("product", product));

                                    Cart existingCart = (Cart) c.uniqueResult();

                                    if (existingCart != null) {

                                        int newQty = existingCart.getQty() + qty;

                                        if (newQty <= product.getQty()) {
                                            existingCart.setQty(newQty);
                                            hibernateSession.update(existingCart);
                                        }

                                    } else {

                                        if (qty <= product.getQty()) {
                                            Cart newCart = new Cart();
                                            newCart.setCustomer(customer);
                                            newCart.setProduct(product);
                                            newCart.setQty(qty);

                                            hibernateSession.save(newCart);
                                        }
                                    }
                                }
                            }

                            tx.commit();
                            hibernateSession.close();

                            ses.removeAttribute("sessionCart"); //==============
                        }

                        responseObject.addProperty("status", true);
                        responseObject.addProperty("message", "2");
                    }
                }
            }

            s.close();
        }
        System.out.println(responseObject);
        String responText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responText);
    }
}
