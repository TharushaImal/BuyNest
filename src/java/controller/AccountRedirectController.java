package controller;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebServlet(name = "AccountRedirectController", urlPatterns = {"/account"})
public class AccountRedirectController extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession ses = req.getSession(false);
        if (ses != null) {
            if (ses.getAttribute("admin") != null) {
                resp.sendRedirect("admin-dashboard.html");
                return;
            } else if (ses.getAttribute("customer") != null) {
                resp.sendRedirect("my-account.html");
                return;
            }
        }
        resp.sendRedirect("sign-in.html");
    }

}
