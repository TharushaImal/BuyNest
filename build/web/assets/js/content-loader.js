function loadHeaderFooter() {
    loadHeader();
    loadFooter();
    
    
        $(document).ready(function ($) {
            var Body = $('body');
            Body.addClass('preloader-site');
        });
        $(window).on("load",function () {
            $('.preloader-wrapper').fadeOut();
            $('body').removeClass('preloader-site');
        });
    
}


    

function loadHeader() {
const data =
        `<div class="container-fluid ">

                <div class="row align-items-center py-3">
                    <div class="col-lg-3 d-none d-lg-block ">
                        <a href="index.html" >
                            <img style="max-height: 70px" class="img-fluid mb-3" src="assets/images/BuyNest-logo03.png" alt="">
                        </a>
                    </div>
                    <div class="col-lg-6 col-6 text-left">
                        <form action="">
                            <div class="input-group">
                                <input type="text" class="form-control border border-warning rounded-pill" placeholder="Search for products">
                                <div class="input-group-append">
                                    <button type="button" class="input-group-text bg-secondary text-primary border border-warning rounded-pill">
                                        <i class="fa fa-search"></i>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="col-lg-3 col-6 text-right">
                        <a href="" class="btn border border-warning rounded-pill">
                            <i class="fas fa-heart text-primary"></i>
                            <span class="badge">0</span>
                        </a>
                        <a href="" class="btn border border-warning rounded-pill">
                            <i class="fas fa-shopping-cart text-primary"></i>
                            <span class="badge">0</span>
                        </a>
                    </div>
                </div>
            </div>
            <!-- Topbar End -->


            <!-- Navbar Start -->
            <div class="container-fluid mb-3">
                <div class="row border-top ">
                    <div class="col-lg-12">
                        <nav class="navbar navbar-expand-lg bg-light navbar-light py-3 py-lg-0 px-0">

                            <a href="" class="text-decoration-none d-block d-lg-none">
                                <img style="max-height: 80px" class="img-fluid mb-3" src="assets/images/BuyNest-logo03.png" alt="">
                            </a>

                            <button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                                <span class="navbar-toggler-icon"></span>
                            </button>

                            <div class="collapse navbar-collapse justify-content-between" id="navbarCollapse">
                                <a class="btn shadow-none d-flex align-items-center justify-content-between bg-primary text-light mr-lg-3 mt-3 mt-lg-0 rounded-pill" data-toggle="collapse" href="#navbar-vertical" style="height: 40px; padding: 0 15px;">
                                    <span class="m-0 text-light mr-2">Categories</span>
                                    <i class="fa fa-angle-down text-light"></i>
                                </a>
                                <div class="navbar-nav  py-0">
                                    <div class="nav-item dropdown">
                                        <a href="#" class="nav-link dropdown-toggle" data-toggle="dropdown"><i class="fa fa-solid fa-user"></i> </a>
                                        <div class="dropdown-menu rounded mr-5">
                                            <a href="my-account.html" class="dropdown-item">My Account</a>
                                            <a href="cart.html" class="dropdown-item">Shopping Cart <i class="fa fa-solid fa-shopping-cart"></i></a>
                                            <a href="#" class="dropdown-item">Whishlist <i class="fa fa-solid fa-heart"></i></a>
                                            <a href="sign-in.html" class="dropdown-item">Login <i class="bi bi-box-arrow-in-right"></i></a>
                                            <a href="sign-up.html" class="dropdown-item">Register <i class="bi bi-box-arrow-in-right"></i></a>
                                            <hr>
                                            <button class="btn btn-outline-warning ml-4 col-10 col-md-11 col-lg-9 rounded-pill" type="button" onclick="signOut();">Logout</button>
                                        </div>
                                    </div>
                                    <a href="index.html" class="nav-item nav-link active">Home</a>
                                    <a href="shop.html" class="nav-item nav-link">Go to Shopping</a>
                                    <a href="detail.html" class="nav-item nav-link">About Us</a>
                                </div>
                                <!--                            <div class="navbar-nav ml-auto py-0">
                                                                
                                                            </div>-->
                            </div>
                        </nav>
                        <!-- Categories  -->
                        <nav class="collapse navbar navbar-vertical navbar-light align-items-start p-0 border border-top-0 border-bottom-0" id="navbar-vertical">
                            <div class="navbar-nav w-100 overflow-hidden" style="height: 410px">
                                <div class="nav-item dropdown">
                                    <a href="#" class="nav-link" data-toggle="dropdown">Dresses <i class="fa fa-angle-down float-right mt-1"></i></a>
                                    <div class="dropdown-menu position-absolute bg-secondary border-0 rounded-0 w-100 m-0">
                                        <a href="" class="dropdown-item">Men's Dresses</a>
                                        <a href="" class="dropdown-item">Women's Dresses</a>
                                        <a href="" class="dropdown-item">Baby's Dresses</a>
                                    </div>
                                </div>
                                <a href="" class="nav-item nav-link">Shirts</a>
                                <a href="" class="nav-item nav-link">Jeans</a>
                                <a href="" class="nav-item nav-link">Swimwear</a>
                                <a href="" class="nav-item nav-link">Sleepwear</a>
                                <a href="" class="nav-item nav-link">Sportswear</a>
                                <a href="" class="nav-item nav-link">Jumpsuits</a>
                                <a href="" class="nav-item nav-link">Blazers</a>
                                <a href="" class="nav-item nav-link">Jackets</a>
                                <a href="" class="nav-item nav-link">Shoes</a>
                            </div>
                        </nav>
                        <!-- Categories  -->
                    </div>
                </div>
            </div>`;
        document.getElementById("welcome").innerHTML = data;
}

function loadFooter(){
    const data = 
            `<div class="container-fluid bg-secondary text-dark mt-5 pt-5">
                <div class="row px-xl-5 pt-5">
                    <div class="col-lg-4 col-md-12 mb-5 pr-3 pr-xl-5">
                        <a href="" class="text-decoration-none">
                            <!--<h1 class="mb-4 display-5 font-weight-semi-bold"><span class="text-primary font-weight-bold border border-white px-3 mr-1">E</span>Shopper</h1>-->
                            <img style="max-height: 90px" class="img-fluid mb-3" src="assets/images/BuyNest-logo02.png" alt="">
                        </a>
                        <p>At BUYNEST, we craft not just products, but memories. Nest your feelings in gifts that speak.</p>
                        <p class="mb-2"><i class="fa fa-map-marker-alt text-primary mr-3"></i>328, Colombo Road, Negombo, Sri Lanka</p>
                        <p class="mb-2"><i class="fa fa-envelope text-primary mr-3"></i>support@buynest.com</p>
                        <p class="mb-0"><i class="fa fa-phone-alt text-primary mr-3"></i>+94 71 988 8910</p>
                    </div>
                    <div class="col-lg-8 col-md-12">
                        <div class="row">
                            <div class="col-md-4 mb-5">
                                <h5 class="font-weight-bold text-dark mb-4">Quick Links</h5>
                                <div class="d-flex flex-column justify-content-start">
                                    <a class="text-dark mb-2" href="index.html"><i class="fa fa-angle-right mr-2"></i>Home</a>
                                    <a class="text-dark mb-2" href="shop.html"><i class="fa fa-angle-right mr-2"></i>Go to Shoping</a>
                                    <a class="text-dark mb-2" href="detail.html"><i class="fa fa-angle-right mr-2"></i>About Us</a>
                                    <a class="text-dark mb-2" href="cart.html"><i class="fa fa-angle-right mr-2"></i>Shopping Cart</a>
                                    <a class="text-dark mb-2" href="#"><i class="fa fa-angle-right mr-2"></i>Wishlist</a>
                                    <a class="text-dark" href="#"><i class="fa fa-angle-right mr-2"></i>My Account</a>
                                </div>
                            </div>
                            <div class="col-md-8 mb-5">
                                <h5 class="font-weight-bold text-dark mb-4">Newsletter</h5>
                                <form action="">
                                    <div class="form-group">
                                        <input type="text" class="form-control rounded-pill border-0 py-4" placeholder="Your Name" required="required" />
                                    </div>
                                    <div class="form-group">
                                        <input type="email" class="form-control rounded-pill border-0 py-4" placeholder="Your Email"
                                               required="required" />
                                    </div>
                                    <div>
                                        <button class="btn btn-primary btn-block border-0 rounded-pill py-3" type="submit">Subscribe Now</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row border-top border-light mx-xl-5 py-4">
                    <div class="col-md-6 px-xl-0">
                        <p class="mb-md-0 text-center text-md-left text-dark">
                            &copy; <a class="text-dark font-weight-semi-bold" href="#">BUYNEST</a>. All Rights Reserved. Designed
                            by
                            <a class="text-dark font-weight-semi-bold" href="#">TDAM Projects</a><br>
                            Distributed By <a href="#" target="_blank">ClimaXion</a>
                        </p>
                    </div>
                    <div class="col-md-6 px-xl-0 text-center text-md-right">
                        <img class="img-fluid" src="assets/images/payments.png" alt="">
                    </div>
                </div>
            </div>`;
    
    document.getElementById("bye").innerHTML = data;
}
