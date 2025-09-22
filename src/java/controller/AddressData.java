package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.City;
import hibernate.District;
import hibernate.HibernateUtil;
import hibernate.Province;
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
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "AddressData", urlPatterns = {"/AddressData"})
public class AddressData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);
        
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        
        //search-provinces
        Criteria c1 = s.createCriteria(Province.class);
        List<Province> provinceList = c1.list();
        
        //search-districts
        Criteria c2 = s.createCriteria(District.class);
        List<District> districtList = c2.list();
        
        //search-cities
        Criteria c3 = s.createCriteria(City.class);
        List<City> cityList = c3.list();
        
        Gson gson = new Gson();
        
        responseObject.add("provinceList", gson.toJsonTree(provinceList));
        responseObject.add("districtList", gson.toJsonTree(districtList));
        responseObject.add("cityList", gson.toJsonTree(cityList));
        
        responseObject.addProperty("status", true);
//        System.out.println(responseObject);
        String toJson = gson.toJson(responseObject);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
        s.close();
    }
}
