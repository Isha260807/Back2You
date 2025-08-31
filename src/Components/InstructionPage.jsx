import React from "react";



const InstructionPage = () => {
    return(
    <div className="w-full min-h-screen p-16 flex flex-col gap-x-6 ">
       
       {/* Instructions section */}

       <div className="w-full max-w-5xl bg-gray-800 bg-opacity-60 rounded-2xl shadow-md p-8 pt-12 max-w-2xl mx-auto border border-green-600  shadow-green-400 border-1.5">
           <h1 className="text-white text-4xl md:text-5xl font-extrabold mb-4 leading-tight ">HOW TO USE BACK2YOU</h1>

           <p className="text-gray-300 text-lg mb-8">Follow these simple steps to get the most out of Back2You.</p>

           {/* steps */}
           <div>
              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">1</div>
                <p className="text-white text-lg flex-grow">Sign in or create an account to save your progress.</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">2</div>
                <p className="text-white text-lg flex-grow">Report a LOST item: add photos, location, and a short description.</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">3</div>
                <p className="text-white text-lg flex-grow">Tag your belongings: generate a dynamic QR code for each item and stick it on.</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">4</div>
                <p className="text-white text-lg flex-grow">FOUND something? Scan the QR or search by keywords to notify the owner.</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">5</div>
                <p className="text-white text-lg flex-grow">Chat safely inside Back2You to coordinate the return — no personal numbers share</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">6</div>
                <p className="text-white text-lg flex-grow">Track status in your dashboard: Pending → Matched → Returned..</p>
              </div>

              <div className="bg-gray-700 rounded-lg p-6 mb-4 shadow-md flex items-start border border-green-600">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-600 text-white font-bold rounded-full flex items-center justify-center mr-4 border border-gray-500">7</div>
                <p className="text-white text-lg flex-grow">Follow meet-up tips and mark the item as returned to earn goodwill points.</p>
              </div>

           </div>


           {/* continue button */}
       
          <button className="continue-btn m-4">
              Continue 
            <span className="arrow">➔</span>
          </button>

          
       </div>


       

    </div>
    )
}

export default InstructionPage;