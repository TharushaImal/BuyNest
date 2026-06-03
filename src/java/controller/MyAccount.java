package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Address;
import hibernate.City;
import hibernate.Customer;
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

@WebServlet(name = "MyAccount", urlPatterns = {"/MyAccount"})
public class MyAccount extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        HttpSession ses = request.getSession(false);
        if (ses != null && ses.getAttribute("customer") != null) {
            Customer customer = (Customer) ses.getAttribute("customer");
            JsonObject responseObject = new JsonObject();
            responseObject.addProperty("firstName", customer.getFirstName());
            responseObject.addProperty("lastName", customer.getLastName());
            responseObject.addProperty("password", customer.getPassword());

            String since = new SimpleDateFormat("MMM yyyy").format(customer.getCreatedAt());
            responseObject.addProperty("since", since);

            Gson gson = new Gson();
            SessionFactory sf = HibernateUtil.getSessionFactory();
            Session s = sf.openSession();
            Criteria c = s.createCriteria(Address.class);
            c.add(Restrictions.eq("customer", customer));
            if (!c.list().isEmpty()) {
                List<Address> addressList = c.list();
                responseObject.add("addressList", gson.toJsonTree(addressList));
            }
//            Address ad = new Address();
//            String district = ad.getCity().getDistrict().getProvince().getName();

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
        JsonObject userData = gson.fromJson(request.getReader(), JsonObject.class);

        String firstName = userData.get("firstName").getAsString();
        String lastName = userData.get("lastName").getAsString();
        String lineOne = userData.get("lineOne").getAsString();
        String lineTwo = userData.get("lineTwo").getAsString();
        String postalCode = userData.get("postalCode").getAsString();
        String phone = userData.get("phone").getAsString();
        int provinceId = userData.get("provinceId").getAsInt();
        int districtId = userData.get("districtId").getAsInt();
        int cityId = userData.get("cityId").getAsInt();
        String currentPassword = userData.get("currentPassword").getAsString();
        String newPassword = userData.get("newPassword").getAsString();
        String confirmPassword = userData.get("confirmPassword").getAsString();
//        System.out.println(provinceId);
//        System.out.println(districtId);
//        System.out.println(cityId);
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        if (firstName.isEmpty()) {
            responseObject.addProperty("message", "First Name can not be empty!");
        } else if (lastName.isEmpty()) {
            responseObject.addProperty("message", "Last Name can not be empty!");
        } else if (lineOne.isEmpty()) {
            responseObject.addProperty("message", "Enter address line one");
        } else if (lineTwo.isEmpty()) {
            responseObject.addProperty("message", "Enter address line two");
        } else if (provinceId == 0) {
            responseObject.addProperty("message", "Select a province");
        } else if (districtId == 0) {
            responseObject.addProperty("message", "Select a district");
        } else if (cityId == 0) {
            responseObject.addProperty("message", "Select a city");
        } else if (postalCode.isEmpty()) {
            responseObject.addProperty("message", "Enter your postal code");
        } else if (!Util.isCodeValid(postalCode)) {
            responseObject.addProperty("message", "Enter correct postal code");
        } else if (phone.isEmpty()) {
            responseObject.addProperty("message", "Enter your phone number");
        } else if (!Util.isMobileValid(phone)) {
            responseObject.addProperty("message", "Enter a valid mobile number");
        } else if (currentPassword.isEmpty()) {
            responseObject.addProperty("message", "Enter your current password");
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
//            responseObject.addProperty("message", "success");
            HttpSession ses = request.getSession();
            if (ses.getAttribute("user") != null) {
                Customer customer = (Customer) ses.getAttribute("user"); //get session user

                SessionFactory sf = HibernateUtil.getSessionFactory();
                Session s = sf.openSession();

                Criteria c = s.createCriteria(Customer.class);
                c.add(Restrictions.eq("email", customer.getEmail()));//session user email
                if (!c.list().isEmpty()) {
                    Customer customer1 = (Customer) c.list().get(0); //db user

                    customer1.setFirstName(firstName);
                    customer1.setLastName(lastName);
                    if (!confirmPassword.isEmpty()) {
                        customer1.setPassword(confirmPassword);
                    } else {
                        customer1.setPassword(currentPassword);
                    }

                    City city = (City) s.load(City.class, cityId); // primary key search
                    Address address = new Address();
                    address.setLineOne(lineOne);
                    address.setLineTwo(lineTwo);
                    address.setPostalCode(postalCode);
                    address.setCity(city);
                    address.setCustomer(customer1);
                    address.setPhone(phone);

                    s.merge(customer1);
                    s.save(address);

                    s.beginTransaction().commit();

                    //session-management
                    ses.setAttribute("user", customer1);
                    //session-management-end

                    responseObject.addProperty("status", true);
                    responseObject.addProperty("message", "User profile details update successfully!");
                    s.close();
                }
            }
        }
        System.out.println(responseObject);
        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
    }
}
