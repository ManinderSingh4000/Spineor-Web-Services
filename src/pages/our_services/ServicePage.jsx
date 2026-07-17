import { Link, useParams } from "react-router-dom";
import { ourServicesMeta } from "../../layouts/Navbar/ourServicesMenu";

const ServicePage = () => {
  const { slug } = useParams();
  const service = ourServicesMeta[slug];

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-3xl font-semibold text-[#0f1941]">Service not found</h1>
        <Link to="/" className="mt-4 inline-block text-[#184a88] hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      <section className="bg-[#0d1f3c] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm text-white/70 mb-3">
            home &rsaquo; our services &rsaquo; {service.label.toLowerCase()}
          </p>
          <h1 className="text-3xl md:text-5xl font-semibold max-w-3xl">{service.label}</h1>
          <p className="mt-6 text-white/85 max-w-2xl leading-relaxed">
            Partner with Spineor to build, scale, and optimize your technology capabilities with
            specialists who understand {service.label.toLowerCase()} delivery end to end.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-8 px-8 py-3 border-2 border-white rounded hover:bg-white hover:text-[#0d1f3c] transition"
          >
            talk to our experts
          </Link>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-semibold text-[#0f1941] mb-4">What we deliver</h2>
            <p className="text-gray-700 leading-relaxed">
              From strategy and solution design through implementation and ongoing support, our
              teams help you move faster with the right talent, proven delivery models, and
              measurable outcomes aligned to your business goals.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-[#184a88] mb-4">Explore more services</h3>
            <ul className="space-y-2 text-sm">
              {Object.values(ourServicesMeta)
                .filter((item) => item.path !== service.path)
                .slice(0, 6)
                .map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-[#444] hover:text-[#184a88]">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
