package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Address;
import hibernate.Admin;
import hibernate.HibernateUtil;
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
import model.Util;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AdminAccount", urlPatterns = {"/AdminAccount"})
public class AdminAccount extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        HttpSession ses = request.getSession(false);
        if (ses != null && ses.getAttribute("admin") != null) {
            Admin admin = (Admin) ses.getAttribute("admin");
            System.out.println(admin);
            JsonObject responseObject = new JsonObject();
            responseObject.addProperty("userName", admin.getUsername());
            responseObject.addProperty("role", admin.getRole().getName());
            responseObject.addProperty("email", admin.getEmail());
            responseObject.addProperty("password", admin.getPassword());

            Gson gson = new Gson();

//            System.out.println(responseObject);
            String toJson = gson.toJson(responseObject);
            response.setContentType("application/json");
            response.getWriter().write(toJson);
        } 
//        else {
//            response.sendRedirect("sign-in.html");
//        }
    }

    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject adminData = gson.fromJson(request.getReader(), JsonObject.class);

        String username = adminData.get("username").getAsString();
        String role = adminData.get("role").getAsString();
        String currentEmail = adminData.get("currentEmail").getAsString();
        String newEmail = adminData.get("newEmail").getAsString();
        String confirmEmail = adminData.get("confirmEmail").getAsString();
        String currentPassword = adminData.get("currentPassword").getAsString();
        String newPassword = adminData.get("newPassword").getAsString();
        String confirmPassword = adminData.get("confirmPassword").getAsString();

        System.out.println(username);
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (username.isEmpty()) {
            responseObject.addProperty("message", "UserName can not be empty!");
        } else if (role.isEmpty()) {
            responseObject.addProperty("message", "Member Role can not be empty!");
        } else if (currentEmail.isEmpty()) {
            responseObject.addProperty("message", "Current email can not be empty!");
        } else if (!newEmail.isEmpty() && !Util.isEmailValid(newEmail)) {
            responseObject.addProperty("message", "New Email is not a valid Email!");
        } else if (!newEmail.isEmpty() && newEmail.equals(currentEmail)) {
            responseObject.addProperty("message", "The new Email cannot be the same as the current Email!");
        } else if (!confirmEmail.isEmpty() && !Util.isEmailValid(confirmEmail)) {
            responseObject.addProperty("message", "Confirm Email is not a valid Email. Please check again!");
        } else if (!confirmEmail.equals(newEmail)) {
            responseObject.addProperty("message", "Confirmed Email does not matching entered new Email!");
        } else if (currentPassword.isEmpty()) {
            responseObject.addProperty("message", "Current password can not be empty!");
        } else if (!newPassword.isEmpty() && !Util.isPasswordValid(newPassword)) {
            responseObject.addProperty("message", "The password must contains at least uppercase, lowecase,"
                    + " number, special character and to be minimum eight characters long!");
        } else if (!newPassword.isEmpty() && newPassword.equals(currentPassword)) {
            responseObject.addProperty("message", "The new password cannot be the same as the current password!");
        } else if (!confirmPassword.isEmpty() && !Util.isPasswordValid(confirmPassword)) {
            responseObject.addProperty("message", "The password must contains at least uppercase, lowecase,"
                    + " number, special character and to be minimum eight characters long!");
        } else if (!confirmPassword.equals(newPassword)) {
            responseObject.addProperty("message", "Confirmed password does not matching entered new password!");
        } else {
            HttpSession ses = request.getSession();
            if (ses.getAttribute("user") != null) {
                Admin a = (Admin) ses.getAttribute("user"); //get session user

                SessionFactory sf = HibernateUtil.getSessionFactory();
                Session s = sf.openSession();

                Criteria c = s.createCriteria(Admin.class);
                c.add(Restrictions.eq("email", a.getEmail()));//session user email
                if (!c.list().isEmpty()) {
                    Admin a1 = (Admin) c.list().get(0); //db user

                    if (!confirmEmail.isEmpty()) {
                        a1.setEmail(confirmEmail);
                    } else {
                        a1.setEmail(currentEmail);
                    }

                    if (!confirmPassword.isEmpty()) {
                        a1.setPassword(confirmPassword);
                    } else {
                        a1.setPassword(currentPassword);
                    }

                    //session-management
                    ses.setAttribute("user", a1);
                    //session-management-end

                    s.merge(a1);

                    s.beginTransaction().commit();
                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "User profile details update successfully!");
                    s.close();
                }
            }
        }

        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
    }

}
