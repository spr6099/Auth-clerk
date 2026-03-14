import React from "react";

const Footer = () => {
  return (
    <footer className={footrStyles.footer}>
      <div className={footrStyles.container}>
        <div className={footrStyles.copyright}>
          @{new Date().getFullYear()} Todo wwww.todo.com
        </div>
        <div className={footrStyles.links}>
          <a href="" className={footrStyles.link}>
            Terms
          </a>
          <a href="" className={footrStyles.link}>
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const footrStyles = {
  footer: "mt-24 border-t border-gray-300",
  // same width as navbar
  container:
    "max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-6 sm:py-8 flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 md:gap-0",
  copyright:
    "text-xs sm:text-sm md:text-sm lg:text-base text-gray-600 text-center md:text-left",
  // Links Container: stack on mobile, inline on md+; spacing increases with breakpoints
  links:
    "flex flex-col md:flex-row items-center gap-2 md:gap-4 lg:gap-6 mt-2 md:mt-0",

  // Individual link: responsive text sizing and smooth color transition
  link: "text-sm md:text-sm lg:text-base text-gray-600 hover:text-indigo-600 transition-colors duration-200",
};
