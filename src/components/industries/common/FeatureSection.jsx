import { Check } from "lucide-react";
const FeatureSection = ({...props}) => {
    const{features,backgroundImage,heading,description,cardImage,descriptiontitle , lastLine} = props;
  return (
     <section className=" py-10 md:py-16 px-6"  style={{
                     backgroundImage:`url(${backgroundImage})`,
                     backgroundRepeat:'no-repeat',
                     backgroundSize:'auto 100%'
                 }}>
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-5 md:mb-8">
            {heading}
          </h2>
        </div>
      <div className="max-w-7xl mx-auto">
           <h5 className="text-xl font-semibold mb-4 text-center">
            {descriptiontitle}
          </h5>
          <p className="text-gray-600 mb-6 leading-relaxed  text-center">
            {description}
          </p>

          <div className="grid sm:grid-cols-2 gap-y-6 gap-x-10 mb-4 max-w-2xl mx-auto">
  {features.map((item, index) => (
    <div key={index} className="flex items-start gap-3">
      <Check className="text-red-500 mt-1" size={20} />
      <span className="text-gray-800 text-lg">{item}</span>
    </div>
  ))}
</div>
{  lastLine &&          <p className="text-gray-600 leading-relaxed">Each candidate undergoes a comprehensive evaluation process to ensure both technical proficiency and cultural alignment with our clients’ organizations.</p>}
        
        </div>
    </section>
    )

}

export default FeatureSection;