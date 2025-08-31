import React from "react";
import "../App.css";

const LostAndFoundItem = () => {
    return (
        <div className="w-full max-w-2xl mx-auto bg-gray-800 bg-opacity-80 rounded-2xl shadow-xl p-8 pt-12 border-4 border-[#05445E] shadow-[#05445E] transform transition duration-500 ">
            <div className="flex flex-col gap-6">

                <h1 className="text-white font-extrabold text-4xl sm:text-5xl uppercase text-center tracking-wide">
                    Report a Item
                </h1>

                <div className="space-y-4 text-md ">
                    <label htmlFor="itemType" className="text-md font-medium text-gray-300">
                        Select Your Item Type
                    </label>
                    <select
                        name="itemType"
                        id="itemType"
                        className="w-full p-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#05445E] transition duration-300 "
                    >
                        <option value="Electronics">Electronics</option>
                        <option value="Non-Electronics">Non-Electronics</option>
                    </select>
                </div>
                
                <div className="space-y-4">
                    <label htmlFor="itemColor" className="text-sm font-medium text-gray-300">
                        Enter Color of the Item:
                    </label>
                    <input 
                        type="text" 
                        placeholder="e.g. Black, White"
                        name="itemColor"
                        id="itemColor"
                        className="w-full p-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#05445E] transition duration-300"
                    />
                </div>
                
                <div className="space-y-4">
                    <label htmlFor="itemBrand" className="text-md font-medium text-gray-300">
                        Enter Company/Brand/Model:
                    </label>
                    <input 
                        type="text" 
                        placeholder="e.g. Apple, Dell"
                        name="itemBrand"
                        id="itemBrand"
                        className="w-full p-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#05445E] transition duration-300"
                    />
                </div>
                 
                <div className="space-y-4">
                    <label htmlFor="itemLocation" className="text-md font-medium text-gray-300">
                        Last Location:
                    </label>
                    <input 
                        type="text" 
                        placeholder="e.g. Library, Cafeteria"
                        name="itemLocation"
                        id="itemLocation"
                        className="w-full p-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#05445E] transition duration-300"
                    />
                </div>

                <div className="space-y-4">
                    <label htmlFor="itemDescription" className="text-md font-medium text-gray-300">
                        Description About the item:
                    </label>
                    <textarea
                        name="itemDescription"
                        id="itemDescription"
                        placeholder="Add some description about the item"
                        rows="4"
                        className="w-full p-3 mt-2 rounded-lg bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#05445E] transition duration-300"
                    ></textarea>
                </div>

                <div className="space-y-4">
                    <label htmlFor="itemImage" className="text-md font-medium text-gray-300">
                        Upload Image of the item:
                    </label>
                    <input 
                        type="file"
                        name="itemImage"
                        id="itemImage"
                        accept="image/*"
                        className="block w-full mt-2 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-[#05445E] hover:file:text-white hover:file:cursor-pointer"
                    />
                </div>
                
                <button 
                    type="submit"
                    className="mt-4  w-full p-4 rounded-lg bg-[#68BBE3] text-white font-bold uppercase tracking-wider transition duration-300 hover:bg-[#05445E] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                    Submit
                </button>
            </div>
        </div>
    );
}

export default LostAndFoundItem;