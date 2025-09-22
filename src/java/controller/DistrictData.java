package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.District;
import hibernate.HibernateUtil;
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

@WebServlet(name = "DistrictData", urlPatterns = {"/DistrictData"})
public class DistrictData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        int provinceId = Integer.parseInt(request.getParameter("provinceId"));
        System.out.println(provinceId);
        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();
        
        Criteria c = s.createCriteria(District.class);
        c.add(Restrictions.eq("province", provinceId));
        List<District> districtList = c.list();
        
        Gson gson = new Gson();
        
        String toJson = gson.toJson(districtList);
        response.setContentType("application/json");
        response.getWriter().write(toJson);
        s.close();
    }

    
}
