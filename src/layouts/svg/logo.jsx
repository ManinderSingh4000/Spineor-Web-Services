import logoSrc from "../../assets/spineor-technology-logo.svg";

const Logo = ({ className = "h-9 w-auto md:h-10", alt = "Spineor Technology" }) => {
  return (
    <img
      src={logoSrc}
      alt={alt}
      className={`object-contain object-left ${className}`}
      decoding="async"
    />
  );
};

export default Logo;
