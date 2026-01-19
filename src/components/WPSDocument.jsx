import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 8, fontFamily: 'Helvetica' },
  headerContainer: { marginBottom: 10, textAlign: 'center' },
  companyName: { fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  address: { fontSize: 9, marginBottom: 5 },
  title: { fontSize: 12, fontWeight: 'bold', textDecoration: 'underline', marginBottom: 10 },
  
  // Grid System
  table: { display: "table", width: "auto", borderStyle: "solid", borderWidth: 1, borderColor: '#000', borderRightWidth: 0, borderBottomWidth: 0 },
  tableRow: { margin: "auto", flexDirection: "row" },
  tableCol: { borderStyle: "solid", borderWidth: 1, borderLeftWidth: 0, borderTopWidth: 0, borderColor: '#000' },
  
  // Specific Column Widths to match Excel
  labelCol: { width: '15%', padding: 3, backgroundColor: '#f3f3f3', fontWeight: 'bold' },
  valueCol: { width: '35%', padding: 3 },
  
  sectionHeader: { backgroundColor: '#e0e0e0', padding: 4, fontWeight: 'bold', fontSize: 9, borderBottom: 1 },
  
  signatureBox: { marginTop: 30, flexDirection: 'row', justifyContent: 'space-between' },
  sigLine: { borderTop: 1, width: '30%', paddingTop: 5, textAlign: 'center' }
});

const Cell = ({ label, value }) => (
  <View style={styles.tableRow}>
    <View style={styles.tableCol && styles.labelCol}><Text>{label}</Text></View>
    <View style={styles.tableCol && styles.valueCol}><Text>{value}</Text></View>
  </View>
);

const WPSDocument = ({ data }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* HEADER matching Excel Row 1-4 */}
        <View style={styles.headerContainer}>
          <Text style={styles.companyName}>FATIMA FERTILIZER COMPANY LIMITED</Text>
          <Text style={styles.address}>MUKHTAR GARH, SADIQABAD, PAKISTAN</Text>
          <Text style={styles.title}>WELDING PROCEDURE SPECIFICATION (WPS)</Text>
        </View>

        {/* Top Info Block */}
        <View style={styles.table}>
          <View style={styles.tableRow}>
             <View style={{...styles.tableCol, width: '15%', padding: 3, backgroundColor:'#f3f3f3'}}><Text>WPS #:</Text></View>
             <View style={{...styles.tableCol, width: '35%', padding: 3}}><Text>AUTO-GEN-{data.date}</Text></View>
             <View style={{...styles.tableCol, width: '15%', padding: 3, backgroundColor:'#f3f3f3'}}><Text>Date of Issue:</Text></View>
             <View style={{...styles.tableCol, width: '35%', padding: 3}}><Text>{data.date}</Text></View>
          </View>
          <View style={styles.tableRow}>
             <View style={{...styles.tableCol, width: '15%', padding: 3, backgroundColor:'#f3f3f3'}}><Text>Job Desc:</Text></View>
             <View style={{...styles.tableCol, width: '85%', padding: 3}}><Text>{data.jobDescription}</Text></View>
          </View>
        </View>

        <View style={{ height: 10 }}></View>

        {/* Main Technical Data - Imitating the Split Layout of Excel */}
        <View style={styles.table}>
          <View style={styles.tableRow}>
            {/* Left Column Data */}
            <View style={{ width: '50%' }}>
              <View style={styles.sectionHeader}><Text>BASE METALS</Text></View>
              <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Base Metal:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.baseMetal1}</Text></View>
              </View>
              <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Weld To:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.baseMetal2}</Text></View>
              </View>
              <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Thickness:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.thickness} mm</Text></View>
              </View>
              
               <View style={styles.sectionHeader}><Text>PROCESS</Text></View>
               <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Process:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.process}</Text></View>
              </View>
            </View>

            {/* Right Column Data */}
            <View style={{ width: '50%', borderLeft: 1 }}>
               <View style={styles.sectionHeader}><Text>TECHNICAL SPECS</Text></View>
               <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>P-No:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.pNo}</Text></View>
              </View>
              <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Preheat:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.preheat} °C</Text></View>
              </View>
               <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>PWHT:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.pwhtReq} ({data.holdingTemp})</Text></View>
              </View>
               <View style={styles.tableRow}>
                 <View style={{...styles.tableCol, width: '30%', padding: 3}}><Text>Gas Backing:</Text></View>
                 <View style={{...styles.tableCol, width: '70%', padding: 3}}><Text>{data.gasBacking}</Text></View>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 10 }}></View>

        {/* Filler Metal & Amps Section */}
        <View style={styles.table}>
           <View style={styles.sectionHeader}><Text>FILLER METALS & ELECTRICAL CHARACTERISTICS</Text></View>
           <View style={styles.tableRow}>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>Filler Class:</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>{data.fillerMetal}</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>Diameter:</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>{data.fillerSize} mm</Text></View>
           </View>
           <View style={styles.tableRow}>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>Current Range:</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>{data.amperage} Amps</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>Polarity:</Text></View>
              <View style={{...styles.tableCol, width: '25%', padding: 3}}><Text>DCEN</Text></View>
           </View>
        </View>

        <View style={{ height: 20 }}></View>

        {/* Notes from Excel (Row 66-70) */}
        <View style={{ border: 1, padding: 5 }}>
            <Text style={{fontWeight: 'bold', marginBottom: 5}}>REMARKS / STANDARD INSTRUCTIONS:</Text>
            <Text>1. All Flux covered electrodes should be dried in suitable oven at 150-250°C.</Text>
            <Text>2. Desiccators Should be used for Low Hydrogen Electrodes.</Text>
            <Text>3. Surfaces to be welded should be clean from paint, oil, grease, dust, etc.</Text>
            <Text>4. First 3-5 mm welding to be done with {data.process === 'GTAW' ? 'ER347' : 'E347'} if SS.</Text>
            <Text>5. Maintain Preheat temperature during welding.</Text>
        </View>

        {/* Signatures */}
        <View style={styles.signatureBox}>
            <View style={styles.sigLine}>
                <Text>Prepared By</Text>
                <Text style={{fontWeight: 'bold', marginTop: 5}}>{data.projectEngineer}</Text>
                <Text style={{fontSize: 7}}>Project Engineer</Text>
            </View>
             <View style={styles.sigLine}>
                <Text>Reviewed By</Text>
                <Text style={{fontWeight: 'bold', marginTop: 5}}>Muzaffar Hussain</Text>
                <Text style={{fontSize: 7}}>Sr. Engr Inspection</Text>
            </View>
             <View style={styles.sigLine}>
                <Text>Approved By</Text>
                <Text style={{marginTop: 5}}>_________________</Text>
                <Text style={{fontSize: 7}}>Manager Inspection</Text>
            </View>
        </View>

      </Page>
    </Document>
  );
};

export default WPSDocument;

