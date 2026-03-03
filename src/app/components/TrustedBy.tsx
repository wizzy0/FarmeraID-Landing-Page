export function TrustedBy() {
  const companies = [
    { name: 'AgroTech' },
    { name: 'FarmHub' },
    { name: 'GreenGrow' },
    { name: 'HydroFarms' },
    { name: 'UrbanCrop' },
    { name: 'SmartFarm' }
  ];

  return (
    <section className="bg-white py-16 px-6 lg:px-8 border-b border-gray-200">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-xs tracking-wider text-gray-400 mb-12 uppercase">
          Trusted by Leading Hydroponic Farms
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10 mb-16">
          {companies.map((company, index) => (
            <div 
              key={index}
              className="w-36 h-10 bg-gray-200 border border-gray-300 rounded-lg flex items-center justify-center text-gray-600 text-sm font-semibold transition-all duration-300 hover:bg-white hover:border-[#3dff28] hover:shadow-lg hover:shadow-[#3dff28]/20 hover:scale-110 hover:text-gray-900 cursor-pointer"
            >
              {company.name}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-16 flex-wrap">
          <div className="text-center">
            <div className="text-4xl font-bold text-[#3dff28] mb-2">2,500+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wide">Active Farms</div>
          </div>
          <div className="h-16 w-px bg-gray-300" />
          <div className="text-center">
            <div className="text-4xl font-bold text-[#3dff28] mb-2">50M+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wide">Data Points</div>
          </div>
          <div className="h-16 w-px bg-gray-300" />
          <div className="text-center">
            <div className="text-4xl font-bold text-[#3dff28] mb-2">98%</div>
            <div className="text-sm text-gray-500 uppercase tracking-wide">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}