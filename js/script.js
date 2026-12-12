//Loading page

var myVar;

function loadingFunction() {
    "use strict";
    myVar = setTimeout(showPage, 2000);
}

function showPage() {
    "use strict";
    // Fade out the loader
    document.getElementById("loader").classList.add("fade-out");

    // After the loader fades out, show the content
    setTimeout(function () {
        document.getElementById("loader").style.display = "none";
        document.getElementById("allContent").classList.add("visible");
    }, 600); // match loader fade-out transition duration
}

$(document).ready(function () {
    "use strict";
    //Header Scroll

    $(function () {
        $(window).on("scroll", function () {
            if ($(window).scrollTop() > 0) {
                $("header").addClass("scrolled");
            } else {
                //remove the background property so it comes transparent again (defined in your css)
                $("header").removeClass("scrolled");
            }
        });
    });

    //Nav

    $(function () {
        $("#nav").click(function () {
            $(this).toggleClass("open");
            $(this).toggleClass("touch");
            $("#main-body").toggleClass("lock-scroll");
            if ($(this).hasClass("open")) {
                //$('body').addClass('lock-scroll');
                $("header").css("background-color", "#FFF");
                $($("nav a").css("color", "#444"));
                $("#logo img").attr("src", "images/LogoDark.svg");
                $($("#nav-icon2 span").css("background", "#444"));
            } else if (!$(this).hasClass("open") && window.location.href.indexOf("events.html") > -1) {
                //$('body').addClass('lock-scroll');
                $("#logo img").attr("src", "images/LogoLight.svg");
                $("header").css("background-color", "");
                $($("#nav-icon2 span").css("background", "#FFF"));
            } else if (!$(this).hasClass("open") && window.location.href.indexOf("gaming.html") > -1) {
                //$('body').addClass('lock-scroll');
                $("#logo img").attr("src", "images/LogoLight.svg");
                $("header").css("background-color", "");
                $($("#nav-icon2 span").css("background", "#FFF"));
            } else if (!$(this).hasClass("open") && window.location.href.indexOf("bing.html") > -1) {
                //$('body').addClass('lock-scroll');
                $("#logo img").attr("src", "images/LogoLight.svg");
                $("header").css("background-color", "");
                $($("#nav-icon2 span").css("background", "#FFF"));
            } else if (!$(this).hasClass("open") && window.location.href.indexOf("tmo.html") > -1) {
                //$('body').addClass('lock-scroll');
                $("#logo img").attr("src", "images/LogoLight.svg");
                $("header").css("background-color", "");
                $($("#nav-icon2 span").css("background", "#FFF"));
            } else if (!$(this).hasClass("open") && window.location.href.indexOf("add-in.html") > -1) {
                //$('body').addClass('lock-scroll');
                $("#logo img").attr("src", "images/LogoLight.svg");
                $("header").css("background-color", "");
                $($("#nav-icon2 span").css("background", "#FFF"));
            } else {
                $("header").css("background-color", "");
                //$('body').removeClass('lock-scroll');
            }
        });
    });

    //Nav switch

    $(function () {
        if (window.location.href.indexOf("bing") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if (window.location.href.indexOf("events") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $("nav a").css("color", "#FFF");
            $("#nav-icon2 span").css("background", "#FFF");
        } else if (window.location.href.indexOf("gaming") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $("nav a").css("color", "#FFF");
            $("#nav-icon2 span").css("background", "#FFF");
        } else if (window.location.href.indexOf("tmo") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if (window.location.href.indexOf("add-in") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if ($("#nav").hasClass("open")) {
            $("#logo img").attr("src", "images/LogoDark.svg");
            $($("nav a").css("color", "#444"));
            $($("#nav-icon2 span").css("background", "#444"));
        } else {
            $("#logo img").attr("src", "images/LogoDark.svg");
            $($("nav a").css("color", "#444"));
            $($("#nav-icon2 span").css("background", "#444"));
        }
    });

    $(window).scroll(function () {
        if ($(document).scrollTop() == 0 && window.location.href.indexOf("bing.html") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if ($(document).scrollTop() == 0 && window.location.href.indexOf("events.html") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if ($(document).scrollTop() == 0 && window.location.href.indexOf("gaming.html") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if ($(document).scrollTop() == 0 && window.location.href.indexOf("tmo.html") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else if ($(document).scrollTop() == 0 && window.location.href.indexOf("add-in.html") > -1) {
            $("#logo img").attr("src", "images/LogoLight.svg");
            $($("nav a").css("color", "#FFF"));
            $($("#nav-icon2 span").css("background", "#FFF"));
        } else {
            $("#logo img").attr("src", "images/LogoDark.svg");
            $($("nav a").css("color", "#444"));
            $($("#nav-icon2 span").css("background", "#444"));
        }
    });

    $(function () {
        $("#nav-icon2").click(function () {
            $(this).toggleClass("open");
        });
        $("a").on("click", function () {
            $("#nav-icon2").removeClass("open");
        });
    });

    //Dynamic Date
    document.getElementById("year").textContent = new Date().getFullYear();

    //Footer Mailto

    $(".footer-button").click(function () {
        window.open("mailto:chris@chrislockwood.me", "_blank");
    });
});
