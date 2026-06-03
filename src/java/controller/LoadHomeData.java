package controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import hibernate.Category;
import hibernate.HibernateUtil;
import hibernate.Product;
import hibernate.Status;
import hibernate.SubCategory;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Collections;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadHomeData", urlPatterns = {"/LoadHomeData"})
public class LoadHomeData extends HttpServlet {

    private static final int ACTIVE_STATUS_ID = 2;

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", false);

        SessionFactory sf = HibernateUtil.getSessionFactory();
        Session s = sf.openSession();

        Criteria c1 = s.createCriteria(Category.class);
        List<Category> categoryList = c1.list();
        responseObject.add("categoryList", gson.toJsonTree(categoryList));

        Criteria c2 = s.createCriteria(SubCategory.class);
        List<SubCategory> subCategoryList = c2.list();
        responseObject.add("subCategoryList", gson.toJsonTree(subCategoryList));

        Criteria c3 = s.createCriteria(Product.class);
        c3.addOrder(Order.desc("id"));

        Status status = (Status) s.get(Status.class, LoadHomeData.ACTIVE_STATUS_ID);
        c3.add(Restrictions.eq("status", status));

        c3.setFirstResult(0);
        c3.setMaxResults(8);

        List<Product> newProductList = c3.list();

        responseObject.add("newProductList", gson.toJsonTree(newProductList));

        Criteria c4 = s.createCriteria(Product.class);
        c4.add(Restrictions.eq("status", status));
//        c3.addOrder(org.hibernate.criterion.Order.sqlFormula("RAND()"));
        c4.setMaxResults(50);
        List<Product> list = c4.list();
        Collections.shuffle(list);
        List<Product> productList = list.size() <= 8 ? list : list.subList(0, 8);
        responseObject.add("productList", gson.toJsonTree(productList));

        responseObject.addProperty("status", true);
        response.setContentType("application/json");
        String toJson = gson.toJson(responseObject);
        response.getWriter().write(toJson);
    }

}
