"use client";
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';
import { calculateWPS, MATERIALS, AMPERAGE_DATA } from '@/utils/wpsData';

// Dynamically import PDFDownloadLink to avoid server-side rendering errors
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false, loading: () => <p>Loading PDF Generator...</p> }
);

import WPSDocument from '@/components/WPSDocument';

export default function WPSGenerator() {
  const { register, watch } = useForm({
    defaultValues: {
      projectEngineer: "M Jalal Khan",
      jobDescription: "Build up Repair for P-110",
      baseMetal1: "SS-316",
      baseMetal2: "SS-316",
      process: "GTAW",
      thickness: "5",
      fillerSize: "2.4"
    }
  });

  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  const values = watch();
  
  // Real-time calculation using our logic engine
  const wpsResults = calculateWPS(values);

  // Combine form inputs with calculated results for the PDF
  const finalData = {
    ...values,
    ...wpsResults,
    date: new Date().toISOString().split('T')[0]
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-900 text-white p-6">
          <h1 className="text-3xl font-bold">Fatima Fertilizer WPS Generator</h1>
          <p className="text-blue-200 mt-2">Automated Engineering Specification System</p>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT: INPUTS */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2">1. Input Parameters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Project Engineer</label>
                <input {...register("projectEngineer")} className="w-full p-2 border rounded border-gray-300" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Job Description</label>
                <input {...register("jobDescription")} className="w-full p-2 border rounded border-gray-300" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-1">Base Metal 1</label>
                   <select {...register("baseMetal1")} className="w-full p-2 border rounded border-gray-300">
                     {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-1">Weld To</label>
                   <select {...register("baseMetal2")} className="w-full p-2 border rounded border-gray-300">
                     {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                   </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                 <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-1">Process</label>
                   <select {...register("process")} className="w-full p-2 border rounded border-gray-300">
                     <option value="SMAW">SMAW</option>
                     <option value="GTAW">GTAW</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-1">Thk (mm)</label>
                   <input type="number" {...register("thickness")} className="w-full p-2 border rounded border-gray-300" />
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-1">Filler Dia</label>
                   <select {...register("fillerSize")} className="w-full p-2 border rounded border-gray-300">
                      {/* Dynamically show diameters based on process */}
                      {Object.keys(AMPERAGE_DATA[values.process] || {}).map(d => (
                        <option key={d} value={d}>{d} mm</option>
                      ))}
                   </select>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: PREVIEW & OUTPUT */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">2. Calculated Specs</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
               <div className="p-3 bg-white rounded shadow-sm">
                 <div className="text-xs text-gray-500 uppercase">P-No</div>
                 <div className="font-mono font-bold text-lg">{wpsResults.pNo}</div>
               </div>
               <div className="p-3 bg-white rounded shadow-sm border-l-4 border-blue-500">
                 <div className="text-xs text-gray-500 uppercase">Rec. Filler</div>
                 <div className="font-mono font-bold text-lg text-blue-700">{wpsResults.fillerMetal}</div>
               </div>
               <div className="p-3 bg-white rounded shadow-sm">
                 <div className="text-xs text-gray-500 uppercase">Preheat</div>
                 <div className="font-mono font-bold text-lg">{wpsResults.preheat}°C</div>
               </div>
               <div className="p-3 bg-white rounded shadow-sm">
                 <div className="text-xs text-gray-500 uppercase">Amperage Range</div>
                 <div className="font-mono font-bold text-lg">{wpsResults.amperage}</div>
               </div>
               <div className="p-3 bg-white rounded shadow-sm col-span-2">
                 <div className="text-xs text-gray-500 uppercase">PWHT Requirement</div>
                 <div className={`font-mono font-bold text-lg ${wpsResults.pwhtReq === 'Yes' ? 'text-red-600' : 'text-green-600'}`}>
                    {wpsResults.pwhtReq} {wpsResults.holdingTemp !== 'N/A' && `(${wpsResults.holdingTemp}°C)`}
                 </div>
               </div>
            </div>

            {isClient && (
              <PDFDownloadLink
                document={<WPSDocument data={finalData} />}
                fileName={`WPS-${values.baseMetal1}-${values.process}.pdf`}
                className="w-full block text-center bg-blue-700 text-white py-4 rounded-lg font-bold hover:bg-blue-800 transition shadow-lg"
              >
                {({ loading }) => (loading ? 'Generating PDF...' : 'Download Official PDF')}
              </PDFDownloadLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}