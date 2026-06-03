package model;

import java.io.IOException;
import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

@WebFilter(urlPatterns = {"/my-account.html", "/admin-dashboard.html", "/wishlist.html"}) //http://localhost:8080/Smarttrade/my-account.html?id=2
public class SignInCheckFilter implements Filter {

    @Override
    public void init(FilterConfig filterConfig) throws ServletException {
    }

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req; // casting -> downcasting
        HttpServletResponse response = (HttpServletResponse) res; //casting

        HttpSession ses = request.getSession(false);
        String path = request.getServletPath();
        
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        response.setHeader("Pragma", "no-cache");
        response.setDateHeader("Expires", 0);

        if (path.equals("/my-account.html") || path.equals("/wishlist.html")) {
            if (ses != null && ses.getAttribute("customer") != null) {
                chain.doFilter(req, res);
            } else {
                response.sendRedirect("sign-in.html");
            }
        } else if (path.equals("/admin-dashboard.html")) {
            if (ses != null && ses.getAttribute("admin") != null) {
                chain.doFilter(req, res);
            } else {
                response.sendRedirect("sign-in.html");
            }
        } 
//        else {
//            chain.doFilter(req, res);
//        }

    }

    @Override
    public void destroy() {
    }

}
