package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Address;
import hibernate.Admin;
import hibernate.HibernateUtil;
import hibernate.Role;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import model.Mail;
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "RoleData", urlPatterns = {"/RoleData"})
public class RoleData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        Criteria c = s.createCriteria(Role.class);
        List<Role> roleData = c.list();
//        for (Role role : roleData) {
//            System.out.println(role.getId());
//            System.out.println(role.getName());
//        }

        Gson gson = new Gson();
        String toJson = gson.toJson(roleData);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
        s.close();
    }

    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject userData = gson.fromJson(request.getReader(), JsonObject.class);

        String username = userData.get("username").getAsString();
        int roleId = userData.get("role").getAsInt();
        String email = userData.get("email").getAsString();
        String password = userData.get("password").getAsString();

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (username.isEmpty()) {
            responseObject.addProperty("message", "Username can not be empty!");
        } else if (roleId == 0) {
            responseObject.addProperty("message", "Select a Role");
        } else if (email.isEmpty()) {
            responseObject.addProperty("message", "Email can not be empty!");
        } else if (!Util.isEmailValid(email)) {
            responseObject.addProperty("message", "This email is not valid. Please enter a valid email!");
        } else if (password.isEmpty()) {
            responseObject.addProperty("message", "Password can not be empty!");
        } else if (!Util.isPasswordValid(password)) {
            responseObject.addProperty("message", "The password must contains at least uppercase, lowecase,"
                    + " number, special character and to be minimum eight characters long!");
        } else {
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();

            Criteria criteria = s.createCriteria(Admin.class);
            criteria.add(Restrictions.or(
                    Restrictions.eq("username", username),
                    Restrictions.eq("email", email)
            ));

            if (!criteria.list().isEmpty()) {
                responseObject.addProperty("message", "Member with this Username & Email already exists!");
            } else {
                Role role = (Role) s.load(Role.class, roleId);
                String roleName = role.getName();
                Admin admin = new Admin();
                admin.setUsername(username);
                admin.setRole(role);
                admin.setEmail(email);
                admin.setPassword(password);

                s.save(admin);
                s.beginTransaction().commit();
                //hibernate save

                //send email
                new Thread(new Runnable() {
                    @Override
                    public void run() {
                        Mail.sendMail(email, "BuyNest - New staff member", "<div style=\"margin-left: 8vw; margin-right: 8vw; align-items: left; text-align: left;\">\n"
                                + "        <h3>Hello,</h3>\n"
                                + "        <h3 style=\"margin-left: 2vw;\">Welcome to BuyNest</h3>\n"
                                + "    </div>\n"
                                + "\n"
                                + "    <p style=\"margin-left: 8vw; margin-right: 8vw;\">Here these are your account details:</p>\n"
                                + "    <ul style=\"margin-left: 8vw; margin-right: 8vw;\">\n"
                                + "        <li>Username: <span style=\"font-weight: 700; font-size: 20px;\">" + username + "</span></li>\n"
                                + "        <li>Email: <span style=\"font-weight: 700; font-size: 20px;\">" + email + "</span></li>\n"
                                + "        <li>Membership Role: <span style=\"font-weight: 700; font-size: 20px;\">" + roleName + "</span></li>\n"
                                + "        <li>Temporary password: <span style=\"font-weight: 700; font-size: 20px;\">" + password + "</span></li>\n"
                                + "    </ul>\n"
                                + "    <p style=\"margin-left: 8vw; margin-right: 8vw;\">Please use these credentials to log in to your account and change your password immediately.</p>\n"
                                + "    <p style=\"margin-left: 8vw; margin-right: 8vw;\">Thank you for joining with us!</p>");
                    }
                }).start();
                //send email

                responseObject.addProperty("status", true);
                responseObject.addProperty("message", "Member adding process success.");
            }
            s.close();
        }
        System.out.println(responseObject);
        String responseText = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(responseText);
    }

}
