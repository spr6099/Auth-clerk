import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  SignedIn,
  SignedOut,
  useAuth,
  useClerk,
  useUser,
} from "@clerk/clerk-react";

const Navbar = () => {
  const navigate = useNavigate();

  const { user } = useUser();
  const { getToken, isSignedIn } = useAuth();
  const clerk = useClerk();

  const profileRef = useRef(null);
  const TOKEN_KEY = "token";

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false); // avatar popover

  // Open Clerk sign-in modal (fallback to route if clerk unavailable)
  function openSignInModel() {
    try {
      if (clerk && typeof clerk.openSignIn === "function") {
        clerk.openSignIn();
      } else {
        navigate("/login");
      }
    } catch (e) {
      console.error("Open sign in failed", e);
      navigate("/login");
    }
  }

  // Open Clerk sign-up modal (fallback to route if clerk unavailable)

  function openSignUpModel() {
    try {
      if (clerk && typeof clerk.openSignUp === "function") {
        clerk.openSignUp();
      } else {
        navigate("/signup");
      }
    } catch (e) {
      console.error("Open sign in failed", e);
      navigate("/signup");
    }
  }

  const fetchAndStoreToken = useCallback(async () => {
    try {
      if (!getToken) {
        return null;
      }
      const token = await getToken().catch(() => null);
      if (token) {
        try {
          localStorage.setItem(TOKEN_KEY, token);
        } catch (e) {
          // ignore localStorage errors (private mode, etc.)
          // console.warn("Saving token to localStorage failed:", e);
        }
        // optional debug
        // console.log("🔐 Clerk token saved → localStorage");
        return token;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }, [getToken]);

  // Keep localStorage token in sync with Clerk auth state
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (isSignedIn) {
        const t = await fetchAndStoreToken({ template: "default" }).catch(
          () => null,
        );
        console.log("t", t);
        if (!t && mounted) {
          // retry once forcing refresh (useful if token not yet available)
          await fetchAndStoreToken({ forceRefresh: true }).catch(() => null);
        }
      } else {
        // signed out: remove token
        try {
          localStorage.removeItem(TOKEN_KEY);
        } catch {}
      }
    })();
    return () => {
      mounted = false;
    };
  }, [isSignedIn, user, fetchAndStoreToken]);

  // Redirect user to app home after successful sign-in if on auth pages
  useEffect(() => {
    if (isSignedIn) {
      const pathname = window.location.pathname || "/";
      if (
        pathname === "/login" ||
        pathname === "/signup" ||
        pathname.startsWith("/auth") ||
        pathname === "/"
      ) {
        navigate("/app/dashboard", { replace: true });
      }
    }
  }, [isSignedIn, navigate]);

  // Close profile popover on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!profileRef.current) return;
      if (!profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) {
      document.addEventListener("mousedown", onDocClick);
      document.addEventListener("touchstart", onDocClick);
    }
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
    };
  }, [profileOpen]);

  // Open Clerk-managed profile page if clerk exposes helper, otherwise navigate to in-app profile
  function handleOpenAccount() {
    if (clerk && typeof clerk.openUserProfile === "function") {
      try {
        clerk.openUserProfile();
        setProfileOpen(false);
        return;
      } catch (e) {
        // fallthrough
      }
    }
    navigate("/app/business");
    setProfileOpen(false);
  }

  return (
    <header className={navbarStyles.header}>
      <div className={navbarStyles.container}>
        <nav className={navbarStyles.nav}>
          <div className={navbarStyles.logoSection}>
            <Link className={navbarStyles.logoLink}>
              <img
                src={logo}
                className={navbarStyles.logoImage}
                alt="Todo Logo"
              />
              <span className={navbarStyles.logoText}>Todo SaaS</span>
            </Link>

            <div className={navbarStyles.desktopNav}>
              <a href="#features" className={navbarStyles.navLink}>
                Features
              </a>
              <a href="#pricing" className={navbarStyles.navLinkInactive}>
                Pricing
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={navbarStyles.authSection}>
              <SignedOut>
                <button
                  className={navbarStyles.signInButton}
                  type="button"
                  onClick={openSignInModel}
                >
                  Sign in
                </button>
                <button className={navbarStyles.signUpButton} type="button">
                  <span onClick={openSignUpModel}>Get started</span>
                </button>
              </SignedOut>
              <SignedIn>
                <div>
                  <button onClick={handleOpenAccount}>profile</button>
                </div>
              </SignedIn>
            </div>

            {/* Mobile menu toggle   */}

            <button
              onClick={() => setOpen(!open)}
              className={navbarStyles.mobileMenuButton}
            >
              X
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menus */}
      <div
        className={`${open ? "block" : "hidden"} ${navbarStyles.mobileMenu}`}
      >
        <div className={navbarStyles.mobileMenuContainer}>
          <a href="" className={navbarStyles.mobileNavLink}>
            Features
          </a>
          <a href="" className={navbarStyles.mobileNavLink}>
            Pricing
          </a>
          <a href="" className={navbarStyles.mobileNavLink}>
            FAQ
          </a>
          <div className={navbarStyles.mobileAuthSection}>
            <SignedOut>
              <button
                onClick={openSignInModel}
                className={navbarStyles.mobileSignIn}
              >
                Sign In
              </button>
              <button
                onClick={openSignUpModel}
                className={navbarStyles.mobileSignUp}
              >
                Get started
              </button>
            </SignedOut>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

const navbarStyles = {
  //header
  header:
    "fixed w-full z-30 border-b border-gray-300    bg-white/80 backdrop-blur-sm ",
  container: "max-w-7xl mx-auto px-6",
  nav: "flex items-center justify-between h-16",

  //logo section
  logoSection: "flex items-center gap-4",
  logoLink: "inline-flex items-center",
  logoImage: "h-12 w-12 object-contain",
  logoText: "font-semibold text-lg tracking-tight",

  //   Desktop navigation
  desktopNav: "hidden md:flex items-center space-x-6 ml-6",
  navLink: "text:sm hover:text-indigo-600 transition",
  navLinkInactive: "text-sm text-gray-600 hover:text-indigo-600 transition",

  // Desktop Auth Buttons
  authSection: "hidden items-center md:flex gap-4",
  signInButton:
    "text-sm font-medium text-gray-700 hover:text-gray-900 px-4 py-2",
  signUpButton: "px-6 py-3 bg-blue-600  text-white font-semibold rounded-xl",

  // Mobile menu button
  mobileMenuButton: "md:hidden",
  // Mobile Menu
  mobileMenu: "md:hidden border-t border-gray-400",
  mobileMenuContainer: "px-6 py-4 space-y-3",
  mobileNavLink: "block",
  mobileAuthSection: "pt-3",
  mobileSignIn: "block text-gray-700 py-2",
  mobileSignUp:
    "block mt-2 px-4 py-2 rounded-md bg-indigo-600 text-white text-center",
};
