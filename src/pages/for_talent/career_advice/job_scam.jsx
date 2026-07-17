import React from "react";
import { Link } from "react-router-dom";
import Image2 from "../../../assets/Services/img-2.jpg"

const latestJobs = [
  {
    id: 902,
    title: "mis",
    location: "karol bagh, delhi",
    type: "temporary",
    date: "posted 27 march 2026",
  },
  {
    id: 903,
    title: "design head - pressure vessels",
    location: "mumbai, maharashtra",
    type: "permanent",
    date: "posted 27 march 2026",
  },
  {
    id: 904,
    title: "procure to pay analyst",
    location: "pune, maharashtra",
    type: "temporary",
    date: "posted 27 march 2026",
  },
];


const Job_Scam_ = () => {
  return (
    <div className="w-full flex flex-col">
      <section className="bg-[#0b1f4d] text-white py-10 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-7xl mx-auto px-4 lg:px-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                how to avoid and report job scams.
              </h1>
              <div className="flex gap-4 mt-[30px]">
                <button className="h-[60px] min-w-[120px] text-lg leading-[56px] px-8 border-2 border-[#fff] text-[#fff] hover:bg-[#fff] hover:text-[#175197] rounded">
                   report a scam
                </button>
              </div>
            </div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg"className="max-w-100 max-h-100" viewBox="0 0 727 730" fill="none">
                <path d="M363.99 623.96C294.81 623.96 229.78 597.02 180.86 548.11C131.94 499.19 105.01 434.16 105.01 364.98C105.01 295.8 131.95 230.77 180.86 181.85C229.78 132.93 294.81 106 363.99 106C433.17 106 498.2 132.94 547.12 181.85C596.04 230.77 622.97 295.8 622.97 364.98C622.97 434.16 596.03 499.19 547.12 548.11C498.2 597.03 433.17 623.96 363.99 623.96ZM363.99 157.5C249.59 157.5 156.52 250.57 156.52 364.97C156.52 479.37 249.59 572.44 363.99 572.44C478.39 572.44 571.46 479.37 571.46 364.97C571.46 250.57 478.39 157.5 363.99 157.5Z" fill="#F5F3EE"/>
                <path d="M363.99 623.96C294.81 623.96 229.78 597.02 180.86 548.11C131.94 499.19 105.01 434.16 105.01 364.98C105.01 295.8 131.95 230.77 180.86 181.85C229.78 132.93 294.81 106 363.99 106C433.17 106 498.2 132.94 547.12 181.85C596.04 230.77 622.97 295.8 622.97 364.98C622.97 434.16 596.03 499.19 547.12 548.11C498.2 597.03 433.17 623.96 363.99 623.96ZM363.99 157.5C249.59 157.5 156.52 250.57 156.52 364.97C156.52 479.37 249.59 572.44 363.99 572.44C478.39 572.44 571.46 479.37 571.46 364.97C571.46 250.57 478.39 157.5 363.99 157.5Z" fill="#7AACE8"/>
                <path d="M130.76 390.74C116.54 390.74 105 379.21 105 364.98C105 295.8 131.94 230.77 180.85 181.85C229.77 132.93 294.8 106 363.98 106C378.2 106 389.74 117.53 389.74 131.76C389.74 145.99 378.21 157.52 363.98 157.52C249.58 157.52 156.51 250.59 156.51 364.99C156.51 379.21 144.98 390.75 130.75 390.75L130.76 390.74Z" fill="#2175D9"/>
                <path d="M363.99 623.96C294.81 623.96 229.78 597.02 180.86 548.11C131.94 499.19 105.01 434.16 105.01 364.98C105.01 350.76 116.54 339.22 130.77 339.22C145 339.22 156.53 350.75 156.53 364.98C156.53 479.38 249.6 572.45 364 572.45C478.4 572.45 571.47 479.38 571.47 364.98C571.47 350.76 583 339.22 597.23 339.22C611.46 339.22 622.99 350.75 622.99 364.98C622.99 434.16 596.05 499.19 547.14 548.11C498.22 597.03 433.19 623.96 364.01 623.96H363.99Z" fill="#00D7FF"/>
                <path d="M363.99 623.96C349.77 623.96 338.23 612.43 338.23 598.2C338.23 583.97 349.76 572.44 363.99 572.44C478.39 572.44 571.46 479.37 571.46 364.97C571.46 350.75 582.99 339.21 597.22 339.21C611.45 339.21 622.98 350.74 622.98 364.97C622.98 434.15 596.04 499.18 547.13 548.1C498.21 597.02 433.18 623.95 364 623.95L363.99 623.96Z" fill="#A6C8F0"/>
                <path d="M364.389 481.12C428.509 480.885 480.298 428.715 480.063 364.595C479.828 300.475 427.658 248.686 363.538 248.921C299.418 249.156 247.629 301.326 247.864 365.446C248.099 429.566 300.269 481.355 364.389 481.12Z" stroke="#D3E3F7"/>
                <path d="M363.99 623.96C349.77 623.96 338.23 612.43 338.23 598.2C338.23 583.97 349.76 572.44 363.99 572.44C416.64 572.44 466.84 552.69 505.35 516.84C515.76 507.15 532.06 507.73 541.75 518.14C551.44 528.55 550.86 544.85 540.45 554.54C492.38 599.31 429.71 623.96 363.99 623.96Z" fill="white"/>
                <path d="M547.12 218.27C557.18 208.21 557.18 191.9 547.12 181.84C537.06 171.78 520.75 171.78 510.7 181.84C500.64 191.9 500.64 208.21 510.7 218.27C520.76 228.33 537.07 228.33 547.13 218.27" fill="white"/>
                <path d="M363.99 623.96C378.21 623.96 389.75 612.43 389.75 598.2C389.75 583.97 378.22 572.44 363.99 572.44C349.76 572.44 338.23 583.97 338.23 598.2C338.23 612.43 349.76 623.96 363.99 623.96Z" fill="#2175D9"/>
              </svg>
            </div>
          </div>
        </div>
      </section>


      {/* INFO */}
      <section className="py-10 md:py-16 bg-gray-50  px-6">
        <div className=" max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                spineor doesn't charge candidates any money.
              </h2>
              <p className="text-lg text-gray-700 mt-5">
                Be cautious of fraudulent recruiters asking for payment.
              </p>
            </div>
            <div className="">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
                <g clip-path="url(#clip0_209_2)">
                <path d="M187 129.6H256" stroke="#2175D9" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M0 129.6H22" stroke="#2175D9" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M78.22 199.84C76.9 199.84 75.59 199.49 74.39 198.8C72.01 197.43 70.54 194.86 70.54 192.1V184.14H68.39C40.01 184.14 16.88 160.73 16.83 131.96C16.81 118.02 22.26 104.86 32.19 94.91C42.05 85.03 55.05 79.59 68.79 79.59H139.94C168.32 79.59 191.45 103 191.5 131.77C191.52 145.71 186.07 158.87 176.14 168.82C166.28 178.7 153.28 184.14 139.54 184.14H107.53L82.04 198.81C80.84 199.5 79.53 199.84 78.22 199.84ZM68.78 89.59C57.72 89.59 47.23 93.99 39.26 101.97C31.22 110.03 26.8 120.67 26.82 131.94C26.86 155.21 45.51 174.14 68.38 174.14H75.53C78.29 174.14 80.53 176.38 80.53 179.14V188.13L103.69 174.8C104.45 174.36 105.31 174.13 106.18 174.13H139.53C150.6 174.13 161.08 169.73 169.05 161.74C177.09 153.68 181.51 143.04 181.49 131.77C181.45 108.5 162.8 89.57 139.93 89.57H68.78V89.59Z" fill="#2175D9"/>
                <path d="M171.07 31.91H109.52C97.45 31.91 86.04 36.69 77.38 45.36C68.66 54.09 63.87 65.65 63.89 77.89C63.89 78.54 63.91 79.18 63.94 79.83C65.54 79.68 67.16 79.6 68.79 79.6H73.94C73.91 79.03 73.9 78.46 73.89 77.88C73.87 68.31 77.62 59.28 84.45 52.43C91.22 45.65 100.12 41.91 109.51 41.91H171.06C190.48 41.91 206.31 57.98 206.34 77.74C206.36 87.31 202.61 96.34 195.78 103.19C193.06 105.92 189.98 108.15 186.67 109.84C188.07 112.87 189.18 116.06 189.99 119.37C194.69 117.14 199.04 114.08 202.85 110.26C211.57 101.53 216.36 89.97 216.34 77.73C216.3 52.47 195.98 31.92 171.06 31.92L171.07 31.91Z" fill="#00D7FF"/>
                <path d="M229.41 159.61C223.39 153.58 215.44 150.25 207.04 150.25H188.15C186.83 153.74 185.14 157.09 183.08 160.25H207.04C212.77 160.25 218.2 162.53 222.33 166.67C226.5 170.85 228.8 176.37 228.79 182.21C228.77 194.28 219.11 204.1 207.27 204.1H155.36C149.63 204.1 144.2 201.82 140.07 197.68C136.38 193.98 134.17 189.23 133.71 184.14H123.68C124.15 191.9 127.41 199.15 132.99 204.74C139.01 210.77 146.96 214.1 155.36 214.1H207.27C224.62 214.1 238.76 199.8 238.79 182.23C238.81 173.71 235.47 165.68 229.41 159.6V159.61Z" fill="#A6C8F0"/>
                </g>
                <defs>
                <clipPath id="clip0_209_2">
                <rect width="256" height="256" fill="white"/>
                </clipPath>
                </defs>
                </svg>
            </div>
          </div>
        </div>
      </section>

     

       

          <section className="py-10 md:py-16 bg-gray-50  px-6">
            <div className=" max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
                    <g clip-path="url(#clip0_209_2)">
                    <path d="M187 129.6H256" stroke="#2175D9" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M0 129.6H22" stroke="#2175D9" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M78.22 199.84C76.9 199.84 75.59 199.49 74.39 198.8C72.01 197.43 70.54 194.86 70.54 192.1V184.14H68.39C40.01 184.14 16.88 160.73 16.83 131.96C16.81 118.02 22.26 104.86 32.19 94.91C42.05 85.03 55.05 79.59 68.79 79.59H139.94C168.32 79.59 191.45 103 191.5 131.77C191.52 145.71 186.07 158.87 176.14 168.82C166.28 178.7 153.28 184.14 139.54 184.14H107.53L82.04 198.81C80.84 199.5 79.53 199.84 78.22 199.84ZM68.78 89.59C57.72 89.59 47.23 93.99 39.26 101.97C31.22 110.03 26.8 120.67 26.82 131.94C26.86 155.21 45.51 174.14 68.38 174.14H75.53C78.29 174.14 80.53 176.38 80.53 179.14V188.13L103.69 174.8C104.45 174.36 105.31 174.13 106.18 174.13H139.53C150.6 174.13 161.08 169.73 169.05 161.74C177.09 153.68 181.51 143.04 181.49 131.77C181.45 108.5 162.8 89.57 139.93 89.57H68.78V89.59Z" fill="#2175D9"/>
                    <path d="M171.07 31.91H109.52C97.45 31.91 86.04 36.69 77.38 45.36C68.66 54.09 63.87 65.65 63.89 77.89C63.89 78.54 63.91 79.18 63.94 79.83C65.54 79.68 67.16 79.6 68.79 79.6H73.94C73.91 79.03 73.9 78.46 73.89 77.88C73.87 68.31 77.62 59.28 84.45 52.43C91.22 45.65 100.12 41.91 109.51 41.91H171.06C190.48 41.91 206.31 57.98 206.34 77.74C206.36 87.31 202.61 96.34 195.78 103.19C193.06 105.92 189.98 108.15 186.67 109.84C188.07 112.87 189.18 116.06 189.99 119.37C194.69 117.14 199.04 114.08 202.85 110.26C211.57 101.53 216.36 89.97 216.34 77.73C216.3 52.47 195.98 31.92 171.06 31.92L171.07 31.91Z" fill="#00D7FF"/>
                    <path d="M229.41 159.61C223.39 153.58 215.44 150.25 207.04 150.25H188.15C186.83 153.74 185.14 157.09 183.08 160.25H207.04C212.77 160.25 218.2 162.53 222.33 166.67C226.5 170.85 228.8 176.37 228.79 182.21C228.77 194.28 219.11 204.1 207.27 204.1H155.36C149.63 204.1 144.2 201.82 140.07 197.68C136.38 193.98 134.17 189.23 133.71 184.14H123.68C124.15 191.9 127.41 199.15 132.99 204.74C139.01 210.77 146.96 214.1 155.36 214.1H207.27C224.62 214.1 238.76 199.8 238.79 182.23C238.81 173.71 235.47 165.68 229.41 159.6V159.61Z" fill="#A6C8F0"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_209_2">
                    <rect width="256" height="256" fill="white"/>
                    </clipPath>
                    </defs>
                    </svg>
                </div>
                <div>
                  <h2 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[40px] md:leading-[60px]">
                    what is a job scam?
                  </h2>
                  <p className="text-lg text-gray-700 mt-5">
                    Recruitment scams often involve fake online job ads on social platforms and untrusted job portals offering high-paying jobs. Victims may also receive unsolicited text messages or messages from Facebook and Whatsapp that provides jobs that do not exist.
                  </p>
                  <p className="text-lg text-gray-700 mt-5">
                    Job scammers will ask victims to share personal information such as their mobile number OR transfer or remit a small sum of money to secure the fake interview or for more information about the fraudulent jobs. 
                  </p>
                </div>
              </div>
            </div>
          </section>

      {/* HOW TO SPOT FAKE JOB POSTINGS */}
      <section className="py-10 md:py-16 bg-[#f2f2f2] px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[1fr_2fr] gap-10">
            <div>
              <h2 className="text-[26px] md:text-[34px] leading-tight text-[#1f2937]">
                how to spot fake job
                <br />
                postings?
              </h2>
            </div>

            <div className="text-[#374151]">
              <p className="mb-4">
                identify fake job offers with these top warning signs of scams.
              </p>

              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  If money is involved. You&apos;ve been asked to transfer money for
                  a medical check, work pass application or to attend the job
                  interview.
                </li>
                <li>
                  The company has no website or official/corporate social media
                  account.
                </li>
                <li>
                  The job offer was sent from a personal email, a &quot;no-reply&quot;
                  email, and not from the Spineor email domain.
                </li>
                <li>You did not apply for the job.</li>
                <li>The job is too good to be true.</li>
                <li>The job description is unclear or too short.</li>
                <li>
                  Poor use of the English language with multiple typos and
                  grammatical errors in the job advertisement or text messages.
                </li>
                <li>
                  You found the job posting in a random social media community.
                </li>
                <li>
                  Communication channels are limited to social media and messaging
                  platforms such as Facebook, Whatsapp, etc.
                </li>
                <li>
                  On messaging platforms, they ask you for your personal
                  information, such as your mobile number or ID photo.
                </li>
              </ol>

              <p className="mt-6">
                When looking for a job, please do not respond to fraudulent job
                advertisements often shared in unsolicited Facebook groups or
                messaging platforms.
              </p>
              <p className="mt-4">
                You should not respond to suspicious job offers in email or
                messaging platforms (Facebook Messenger, Whatsapp, etc.) or calls
                from unknown numbers.
              </p>
              <p className="mt-4">
                Remember that disclosing your personal and banking details to
                anyone you do not know is never safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEWARE OF ONLINE HIRING SCAM */}
      <section className="bg-[#0b1f4d]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2">
          <div className="px-8 md:px-16 py-14 md:py-10 md:py-16 text-white flex items-center">
            <div className="max-w-md">
              <h2 className="text-[34px] md:text-[46px] tracking-[-1px] leading-[1.05]">
                beware of online
                <br />
                hiring scam.
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/90 mt-6 leading-relaxed">
                Social media and messaging platforms are the rawest channels used
                by scammers.
              </p>
              <p className="text-[14px] md:text-[15px] text-white/90 mt-4 leading-relaxed">
                They come in different styles and forms, so always stay vigilant!
              </p>
            </div>
          </div>
          <div className="min-h-[260px] md:min-h-[380px]">
            <img
              src={Image2}
              alt="Beware of online hiring scam"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* HOW TO REPORT A SCAM */}
      <section className="bg-[#f3f3f1] py-10 md:py-16 md:py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
          <div>
            <h3 className="text-[28px] md:text-[34px] text-[#1f2937] leading-tight">
              how to report a scam?
            </h3>
          </div>

          <div className="text-[#334155] text-[14px] md:text-[15px] leading-7">
            <p>
              Suppose you have been exposed to a fake job advertisement on a
              messaging platform or social media network, received a fake job
              offer in an email or fraudulent job opportunity from an individual
              and/or organisation or are an unfortunate victim of such a job
              scam. In that case, we advise you to file an official report with
              the local police immediately.
            </p>

            <p className="mt-5">
              File a report with the local authorities. By reporting a scammer to
              the police, you are helping us raise awareness of job scams and
              protecting your family and friends from becoming victims of scams.
            </p>

            <p className="mt-5">
              Please provide the local police with all the information you have,
              such as:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Sender&apos;s name and contact information</li>
              <li>A copy of the fraudulent job advertisement</li>
              <li>
                Your chat history with the individual and/or organization
              </li>
              <li>
                The bank account details that you&apos;ve been asked to remit money
                to
              </li>
              <li>
                The banking remittance details (if payment has already been made)
              </li>
            </ul>

            <p className="mt-6">
              At Spineor, we do not condone any illegal activities carried out by
              individuals and/or organizations based on local laws. If you come
              across a job post that looks suspicious and you are unsure of, we
              advise you to call the respective Spineor offices directly to
              verify the job ad or mail us.
            </p>
          </div>
        </div>
      </section>

      {/* REPORT A JOB SCAM FORM */}
      <section className="bg-[#f3f3f1] pb-16 md:pb-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
          <div>
            <h3 className="text-[28px] md:text-[34px] text-[#1f2937] leading-tight">
              report a job scam.
            </h3>
          </div>

          <form className="max-w-[430px] space-y-4">
            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">First name</label>
              <input className="w-full h-11 border border-[#d1d5db] bg-white px-3 outline-none focus:ring-1 focus:ring-[#1d4ed8]" />
            </div>

            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">Last name</label>
              <input className="w-full h-11 border border-[#d1d5db] bg-white px-3 outline-none focus:ring-1 focus:ring-[#1d4ed8]" />
            </div>

            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">Email</label>
              <input type="email" className="w-full h-11 border border-[#d1d5db] bg-white px-3 outline-none focus:ring-1 focus:ring-[#1d4ed8]" />
            </div>

            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">Phone number</label>
              <input className="w-full h-11 border border-[#d1d5db] bg-white px-3 outline-none focus:ring-1 focus:ring-[#1d4ed8]" />
            </div>

            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">
                Issue the individual has experienced
              </label>
              <textarea className="w-full h-28 border border-[#d1d5db] bg-white px-3 py-2 outline-none resize-none focus:ring-1 focus:ring-[#1d4ed8]" />
            </div>

            <div>
              <label className="block text-[13px] text-[#1f2937] mb-1">
                Choose file and upload relevant proofs
              </label>
              <input type="file" className="block w-full text-[12px] text-[#334155] file:mr-3 file:px-3 file:py-1.5 file:border file:border-[#d1d5db] file:bg-white file:text-[12px]" />
            </div>

            <label className="flex items-center gap-2 text-[13px] text-[#1f2937]">
              <input type="checkbox" defaultChecked />
              I agree to privacy notice
            </label>

            <label className="flex items-center gap-2 text-[13px] text-[#1f2937]">
              <input type="checkbox" defaultChecked />
              I agree to the terms &amp; conditions
            </label>

            <button
              type="button"
              className="mt-2 border border-[#9ca3af] px-4 py-2 text-[13px] text-[#1f2937] bg-white hover:bg-[#f8fafc]"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* VIEW OUR LATEST JOBS */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-7">
            <h3 className="text-[44px] tracking-[-2px] leading-[45px] text-[#0f1941]">
              view our latest jobs
            </h3>
            <Link
              to="/jobs"
              className="text-[#0f1941] text-[28px] tracking-[-1px] leading-[29px] underline underline-offset-4 hover:text-[#2175d9]"
            >
              see all jobs
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestJobs.map((job, index) => (
              <article
                key={index}
                className="bg-[#fff] rounded-sm p-7 border border-[#e5e7eb] min-h-[230px] flex flex-col"
              >
                <div className="flex justify-between items-start mb-5">
                  <Link
                    to={`/job-details/${job.id}`}
                    aria-label={`Open jobs listing for ${job.title}`}
                    className="text-[20px] tracking-normal leading-[28px] text-[#2175d9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    {job.title}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Save ${job.title} job`}
                    className="text-gray-400 text-[30px] leading-[22px] hover:text-[#e74536] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    ♡
                  </button>
                </div>

                <div className="text-[#5c6b80] space-y-2 text-sm mb-8">
                  <div className="flex items-center gap-2 text-base">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#6c738d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 2C9.87827 2 7.84344 2.84285 6.34315 4.34315C4.84285 5.84344 4 7.87827 4 10C4 11.892 4.402 13.13 5.5 14.5L12 22L18.5 14.5C19.598 13.13 20 11.892 20 10C20 7.87827 19.1571 5.84344 17.6569 4.34315C16.1566 2.84285 14.1217 2 12 2Z" stroke="#6c738d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-base">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M3.75 9.894C3.75 9.23096 4.01339 8.59507 4.48223 8.12623C4.95107 7.65739 5.58696 7.394 6.25 7.394H17.75C18.413 7.394 19.0489 7.65739 19.5178 8.12623C19.9866 8.59507 20.25 9.23096 20.25 9.894V17.5C20.25 18.163 19.9866 18.7989 19.5178 19.2678C19.0489 19.7366 18.413 20 17.75 20H6.25C5.58696 20 4.95107 19.7366 4.48223 19.2678C4.01339 18.7989 3.75 18.163 3.75 17.5V9.894Z" stroke="#6c738d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M17.75 7.394H6.25C5.58696 7.394 4.95107 7.65739 4.48223 8.12623C4.01339 8.59507 3.75 9.23096 3.75 9.894V10.197C3.75 10.9926 4.06607 11.7557 4.62868 12.3183C5.19129 12.8809 5.95435 13.197 6.75 13.197H17.25C18.0456 13.197 18.8087 12.8809 19.3713 12.3183C19.9339 11.7557 20.25 10.9926 20.25 10.197V9.894C20.25 9.23096 19.9866 8.59507 19.5178 8.12623C19.0489 7.65739 18.413 7.394 17.75 7.394ZM8.603 5.5C8.603 5.10218 8.76104 4.72064 9.04234 4.43934C9.32364 4.15804 9.70517 4 10.103 4H13.897C14.2948 4 14.6764 4.15804 14.9577 4.43934C15.239 4.72064 15.397 5.10218 15.397 5.5V7.394H8.603V5.5Z" stroke="#6c738d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {job.type}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-auto">
                  <span className="text-[14px] tracking-normal leading-6 text-[#6c738d]">
                    {job.date}
                  </span>
                  <Link
                    to={`/job-details/${job.id}`}
                    aria-label={`More details about ${job.title} job`}
                    className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2175d9] rounded"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path d="M12.713 16.713C12.9043 16.521 13 16.2833 13 16V12C13 11.7167 12.904 11.4793 12.712 11.288C12.52 11.0967 12.2827 11.0007 12 11C11.7173 10.9993 11.48 11.0953 11.288 11.288C11.096 11.4807 11 11.718 11 12V16C11 16.2833 11.096 16.521 11.288 16.713C11.48 16.905 11.7173 17.0007 12 17C12.2827 16.9993 12.5203 16.9043 12.713 16.713ZM12.713 8.712C12.9043 8.52067 13 8.28333 13 8C13 7.71667 12.904 7.47933 12.712 7.288C12.52 7.09667 12.2827 7.00067 12 7C11.7173 6.99933 11.48 7.09533 11.288 7.288C11.096 7.48067 11 7.718 11 8C11 8.282 11.096 8.51967 11.288 8.713C11.48 8.90633 11.7173 9.002 12 9C12.2827 8.998 12.5203 8.902 12.713 8.712ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#6c738d"/>
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

            
    </div>
  );
};

export default Job_Scam_; 