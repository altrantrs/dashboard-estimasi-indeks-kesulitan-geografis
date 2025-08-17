var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleRoad_1 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_IKG2024_2 = new ol.format.GeoJSON();
var features_IKG2024_2 = format_IKG2024_2.readFeatures(json_IKG2024_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IKG2024_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IKG2024_2.addFeatures(features_IKG2024_2);
var lyr_IKG2024_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IKG2024_2, 
                style: style_IKG2024_2,
                popuplayertitle: 'IKG2024',
                interactive: true,
    title: 'IKG2024<br />\
    <img src="styles/legend/IKG2024_2_0.png" /> Rendah<br />\
    <img src="styles/legend/IKG2024_2_1.png" /> Sedang<br />\
    <img src="styles/legend/IKG2024_2_2.png" /> Tinggi<br />' });
var format_IKG2021_3 = new ol.format.GeoJSON();
var features_IKG2021_3 = format_IKG2021_3.readFeatures(json_IKG2021_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IKG2021_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IKG2021_3.addFeatures(features_IKG2021_3);
var lyr_IKG2021_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IKG2021_3, 
                style: style_IKG2021_3,
                popuplayertitle: 'IKG2021',
                interactive: true,
    title: 'IKG2021<br />\
    <img src="styles/legend/IKG2021_3_0.png" /> 4,1 - 26,6<br />\
    <img src="styles/legend/IKG2021_3_1.png" /> 26,6 - 36,5<br />\
    <img src="styles/legend/IKG2021_3_2.png" /> 36,5 - 63,2<br />' });
var format_Estimasi2024denganModel2024_4 = new ol.format.GeoJSON();
var features_Estimasi2024denganModel2024_4 = format_Estimasi2024denganModel2024_4.readFeatures(json_Estimasi2024denganModel2024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Estimasi2024denganModel2024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estimasi2024denganModel2024_4.addFeatures(features_Estimasi2024denganModel2024_4);
var lyr_Estimasi2024denganModel2024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estimasi2024denganModel2024_4, 
                style: style_Estimasi2024denganModel2024_4,
                popuplayertitle: 'Estimasi 2024 dengan Model 2024',
                interactive: true,
    title: 'Estimasi 2024 dengan Model 2024<br />\
    <img src="styles/legend/Estimasi2024denganModel2024_4_0.png" /> Rendah<br />\
    <img src="styles/legend/Estimasi2024denganModel2024_4_1.png" /> Sedang<br />\
    <img src="styles/legend/Estimasi2024denganModel2024_4_2.png" /> Tinggi<br />' });
var format_Estimasi2024denganModel2021_5 = new ol.format.GeoJSON();
var features_Estimasi2024denganModel2021_5 = format_Estimasi2024denganModel2021_5.readFeatures(json_Estimasi2024denganModel2021_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Estimasi2024denganModel2021_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estimasi2024denganModel2021_5.addFeatures(features_Estimasi2024denganModel2021_5);
var lyr_Estimasi2024denganModel2021_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estimasi2024denganModel2021_5, 
                style: style_Estimasi2024denganModel2021_5,
                popuplayertitle: 'Estimasi 2024 dengan Model 2021',
                interactive: true,
    title: 'Estimasi 2024 dengan Model 2021<br />\
    <img src="styles/legend/Estimasi2024denganModel2021_5_0.png" /> Rendah<br />\
    <img src="styles/legend/Estimasi2024denganModel2021_5_1.png" /> Sedang<br />\
    <img src="styles/legend/Estimasi2024denganModel2021_5_2.png" /> Tinggi<br />' });
var format_Estimasi2021denganModel2021_6 = new ol.format.GeoJSON();
var features_Estimasi2021denganModel2021_6 = format_Estimasi2021denganModel2021_6.readFeatures(json_Estimasi2021denganModel2021_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Estimasi2021denganModel2021_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estimasi2021denganModel2021_6.addFeatures(features_Estimasi2021denganModel2021_6);
var lyr_Estimasi2021denganModel2021_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estimasi2021denganModel2021_6, 
                style: style_Estimasi2021denganModel2021_6,
                popuplayertitle: 'Estimasi 2021 dengan Model 2021',
                interactive: true,
    title: 'Estimasi 2021 dengan Model 2021<br />\
    <img src="styles/legend/Estimasi2021denganModel2021_6_0.png" /> Rendah<br />\
    <img src="styles/legend/Estimasi2021denganModel2021_6_1.png" /> Sedang<br />\
    <img src="styles/legend/Estimasi2021denganModel2021_6_2.png" /> Tinggi<br />' });
var format_Jateng_Kab_7 = new ol.format.GeoJSON();
var features_Jateng_Kab_7 = format_Jateng_Kab_7.readFeatures(json_Jateng_Kab_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jateng_Kab_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jateng_Kab_7.addFeatures(features_Jateng_Kab_7);
var lyr_Jateng_Kab_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jateng_Kab_7, 
                style: style_Jateng_Kab_7,
                popuplayertitle: 'Jateng_Kab',
                interactive: true,
                title: '<img src="styles/legend/Jateng_Kab_7.png" /> Jateng_Kab'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleRoad_1.setVisible(true);lyr_IKG2024_2.setVisible(true);lyr_IKG2021_3.setVisible(true);lyr_Estimasi2024denganModel2024_4.setVisible(true);lyr_Estimasi2024denganModel2021_5.setVisible(true);lyr_Estimasi2021denganModel2021_6.setVisible(true);lyr_Jateng_Kab_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleRoad_1,lyr_IKG2024_2,lyr_IKG2021_3,lyr_Estimasi2024denganModel2024_4,lyr_Estimasi2024denganModel2021_5,lyr_Estimasi2021denganModel2021_6,lyr_Jateng_Kab_7];
lyr_IKG2024_2.set('fieldAliases', {'fid': 'fid', 'iddesa': 'iddesa', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmdesa': 'nmdesa', 'IKG 2021': 'IKG 2021', 'IKG 2024': 'IKG 2024', 'Data_2021_nmdesa': 'Data_2021_nmdesa', 'Data_2021_ndbi': 'Data_2021_ndbi', 'Data_2021_elevation': 'Data_2021_elevation', 'Data_2021_slope': 'Data_2021_slope', 'Data_2021_ntl': 'Data_2021_ntl', 'Data_2021_ndvi': 'Data_2021_ndvi', 'Data_2021_poi_distance_economic': 'Data_2021_poi_distance_economic', 'Data_2021_poi_distance_health': 'Data_2021_poi_distance_health', 'Data_2021_poi_distance_education': 'Data_2021_poi_distance_education', 'Data_2021_prov_dtsen': 'Data_2021_prov_dtsen', 'Data_2021_kab_dtsen': 'Data_2021_kab_dtsen', 'Data_2021_kec_dtsen': 'Data_2021_kec_dtsen', 'Data_2021_desa_dtsen': 'Data_2021_desa_dtsen', 'Data_2021_iddesa_dtsen': 'Data_2021_iddesa_dtsen', 'Data_2021_iddesa_podes_2024': 'Data_2021_iddesa_podes_2024', 'Data_2021_ikg_2021': 'Data_2021_ikg_2021', 'Data_2021_ikg_2024': 'Data_2021_ikg_2024', });
lyr_IKG2021_3.set('fieldAliases', {'fid': 'fid', 'iddesa': 'iddesa', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmdesa': 'nmdesa', 'IKG 2021': 'IKG 2021', 'IKG 2024': 'IKG 2024', 'Data_2021_nmdesa': 'Data_2021_nmdesa', 'Data_2021_ndbi': 'Data_2021_ndbi', 'Data_2021_elevation': 'Data_2021_elevation', 'Data_2021_slope': 'Data_2021_slope', 'Data_2021_ntl': 'Data_2021_ntl', 'Data_2021_ndvi': 'Data_2021_ndvi', 'Data_2021_poi_distance_economic': 'Data_2021_poi_distance_economic', 'Data_2021_poi_distance_health': 'Data_2021_poi_distance_health', 'Data_2021_poi_distance_education': 'Data_2021_poi_distance_education', 'Data_2021_prov_dtsen': 'Data_2021_prov_dtsen', 'Data_2021_kab_dtsen': 'Data_2021_kab_dtsen', 'Data_2021_kec_dtsen': 'Data_2021_kec_dtsen', 'Data_2021_desa_dtsen': 'Data_2021_desa_dtsen', 'Data_2021_iddesa_dtsen': 'Data_2021_iddesa_dtsen', 'Data_2021_iddesa_podes_2024': 'Data_2021_iddesa_podes_2024', 'Data_2021_ikg_2021': 'Data_2021_ikg_2021', 'Data_2021_ikg_2024': 'Data_2021_ikg_2024', });
lyr_Estimasi2024denganModel2024_4.set('fieldAliases', {'fid': 'fid', 'iddesa': 'iddesa', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmdesa': 'nmdesa', 'IKG 2021': 'IKG 2021', 'IKG 2024': 'IKG 2024', 'Hasil_nmdesa': 'Hasil_nmdesa', 'Hasil_nmkec': 'Hasil_nmkec', 'Hasil_nmkab': 'Hasil_nmkab', 'Hasil_Estimasi 2021': 'Hasil_Estimasi 2021', 'Hasil_Estimasi 2022': 'Hasil_Estimasi 2022', 'Hasil_Estimasi 2023': 'Hasil_Estimasi 2023', 'Hasil_Estimasi 2024': 'Hasil_Estimasi 2024', });
lyr_Estimasi2024denganModel2021_5.set('fieldAliases', {'fid': 'fid', 'iddesa': 'iddesa', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmdesa': 'nmdesa', 'IKG 2021': 'IKG 2021', 'IKG 2024': 'IKG 2024', 'Hasil_nmdesa': 'Hasil_nmdesa', 'Hasil_nmkec': 'Hasil_nmkec', 'Hasil_nmkab': 'Hasil_nmkab', 'Hasil_Estimasi 2021': 'Hasil_Estimasi 2021', 'Hasil_Estimasi 2022': 'Hasil_Estimasi 2022', 'Hasil_Estimasi 2023': 'Hasil_Estimasi 2023', 'Hasil_Estimasi 2024': 'Hasil_Estimasi 2024', });
lyr_Estimasi2021denganModel2021_6.set('fieldAliases', {'fid': 'fid', 'iddesa': 'iddesa', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmdesa': 'nmdesa', 'IKG 2021': 'IKG 2021', 'IKG 2024': 'IKG 2024', 'Hasil_nmdesa': 'Hasil_nmdesa', 'Hasil_nmkec': 'Hasil_nmkec', 'Hasil_nmkab': 'Hasil_nmkab', 'Hasil_Estimasi 2021': 'Hasil_Estimasi 2021', 'Hasil_Estimasi 2022': 'Hasil_Estimasi 2022', 'Hasil_Estimasi 2023': 'Hasil_Estimasi 2023', 'Hasil_Estimasi 2024': 'Hasil_Estimasi 2024', });
lyr_Jateng_Kab_7.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM2_EN': 'ADM2_EN', 'ADM2_PCODE': 'ADM2_PCODE', 'ADM2_REF': 'ADM2_REF', 'ADM2ALT1EN': 'ADM2ALT1EN', 'ADM2ALT2EN': 'ADM2ALT2EN', 'ADM1_EN': 'ADM1_EN', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM0_EN': 'ADM0_EN', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', '_errors': '_errors', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Ar_1': 'Shape_Ar_1', 'ADM2_EN_2': 'ADM2_EN_2', 'ADM2_PCO_1': 'ADM2_PCO_1', 'ADM2_REF_2': 'ADM2_REF_2', 'ADM2ALT1_1': 'ADM2ALT1_1', 'ADM2ALT2_1': 'ADM2ALT2_1', 'ADM1_EN_2': 'ADM1_EN_2', 'ADM1_PCO_1': 'ADM1_PCO_1', 'ADM0_EN_2': 'ADM0_EN_2', 'ADM0_PCO_1': 'ADM0_PCO_1', 'date_2': 'date_2', 'validOn_2': 'validOn_2', 'validTo_2': 'validTo_2', });
lyr_IKG2024_2.set('fieldImages', {'fid': 'TextEdit', 'iddesa': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmdesa': 'TextEdit', 'IKG 2021': '', 'IKG 2024': '', 'Data_2021_nmdesa': 'TextEdit', 'Data_2021_ndbi': 'TextEdit', 'Data_2021_elevation': 'TextEdit', 'Data_2021_slope': 'TextEdit', 'Data_2021_ntl': 'TextEdit', 'Data_2021_ndvi': 'TextEdit', 'Data_2021_poi_distance_economic': 'TextEdit', 'Data_2021_poi_distance_health': 'TextEdit', 'Data_2021_poi_distance_education': 'TextEdit', 'Data_2021_prov_dtsen': 'TextEdit', 'Data_2021_kab_dtsen': 'TextEdit', 'Data_2021_kec_dtsen': 'TextEdit', 'Data_2021_desa_dtsen': 'TextEdit', 'Data_2021_iddesa_dtsen': 'TextEdit', 'Data_2021_iddesa_podes_2024': 'TextEdit', 'Data_2021_ikg_2021': 'TextEdit', 'Data_2021_ikg_2024': 'TextEdit', });
lyr_IKG2021_3.set('fieldImages', {'fid': 'TextEdit', 'iddesa': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmdesa': 'TextEdit', 'IKG 2021': '', 'IKG 2024': '', 'Data_2021_nmdesa': 'TextEdit', 'Data_2021_ndbi': 'TextEdit', 'Data_2021_elevation': 'TextEdit', 'Data_2021_slope': 'TextEdit', 'Data_2021_ntl': 'TextEdit', 'Data_2021_ndvi': 'TextEdit', 'Data_2021_poi_distance_economic': 'TextEdit', 'Data_2021_poi_distance_health': 'TextEdit', 'Data_2021_poi_distance_education': 'TextEdit', 'Data_2021_prov_dtsen': 'TextEdit', 'Data_2021_kab_dtsen': 'TextEdit', 'Data_2021_kec_dtsen': 'TextEdit', 'Data_2021_desa_dtsen': 'TextEdit', 'Data_2021_iddesa_dtsen': 'TextEdit', 'Data_2021_iddesa_podes_2024': 'TextEdit', 'Data_2021_ikg_2021': 'TextEdit', 'Data_2021_ikg_2024': 'TextEdit', });
lyr_Estimasi2024denganModel2024_4.set('fieldImages', {'fid': 'TextEdit', 'iddesa': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmdesa': 'TextEdit', 'IKG 2021': '', 'IKG 2024': '', 'Hasil_nmdesa': 'TextEdit', 'Hasil_nmkec': 'TextEdit', 'Hasil_nmkab': 'TextEdit', 'Hasil_Estimasi 2021': 'TextEdit', 'Hasil_Estimasi 2022': 'TextEdit', 'Hasil_Estimasi 2023': 'TextEdit', 'Hasil_Estimasi 2024': 'TextEdit', });
lyr_Estimasi2024denganModel2021_5.set('fieldImages', {'fid': 'TextEdit', 'iddesa': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmdesa': 'TextEdit', 'IKG 2021': '', 'IKG 2024': '', 'Hasil_nmdesa': 'TextEdit', 'Hasil_nmkec': 'TextEdit', 'Hasil_nmkab': 'TextEdit', 'Hasil_Estimasi 2021': 'TextEdit', 'Hasil_Estimasi 2022': 'TextEdit', 'Hasil_Estimasi 2023': 'TextEdit', 'Hasil_Estimasi 2024': 'TextEdit', });
lyr_Estimasi2021denganModel2021_6.set('fieldImages', {'fid': 'TextEdit', 'iddesa': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmdesa': 'TextEdit', 'IKG 2021': '', 'IKG 2024': '', 'Hasil_nmdesa': 'TextEdit', 'Hasil_nmkec': 'TextEdit', 'Hasil_nmkab': 'TextEdit', 'Hasil_Estimasi 2021': 'TextEdit', 'Hasil_Estimasi 2022': 'TextEdit', 'Hasil_Estimasi 2023': 'TextEdit', 'Hasil_Estimasi 2024': 'TextEdit', });
lyr_Jateng_Kab_7.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADM2_EN': 'TextEdit', 'ADM2_PCODE': 'TextEdit', 'ADM2_REF': 'TextEdit', 'ADM2ALT1EN': 'TextEdit', 'ADM2ALT2EN': 'TextEdit', 'ADM1_EN': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM0_EN': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'date': 'DateTime', 'validOn': 'DateTime', 'validTo': 'DateTime', '_errors': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Ar_1': 'TextEdit', 'ADM2_EN_2': 'TextEdit', 'ADM2_PCO_1': 'TextEdit', 'ADM2_REF_2': 'TextEdit', 'ADM2ALT1_1': 'TextEdit', 'ADM2ALT2_1': 'TextEdit', 'ADM1_EN_2': 'TextEdit', 'ADM1_PCO_1': 'TextEdit', 'ADM0_EN_2': 'TextEdit', 'ADM0_PCO_1': 'TextEdit', 'date_2': 'DateTime', 'validOn_2': 'DateTime', 'validTo_2': 'DateTime', });
lyr_IKG2024_2.set('fieldLabels', {'fid': 'hidden field', 'iddesa': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmdesa': 'inline label - visible with data', 'IKG 2021': 'hidden field', 'IKG 2024': 'inline label - visible with data', 'Data_2021_nmdesa': 'hidden field', 'Data_2021_ndbi': 'hidden field', 'Data_2021_elevation': 'hidden field', 'Data_2021_slope': 'hidden field', 'Data_2021_ntl': 'hidden field', 'Data_2021_ndvi': 'hidden field', 'Data_2021_poi_distance_economic': 'hidden field', 'Data_2021_poi_distance_health': 'hidden field', 'Data_2021_poi_distance_education': 'hidden field', 'Data_2021_prov_dtsen': 'hidden field', 'Data_2021_kab_dtsen': 'hidden field', 'Data_2021_kec_dtsen': 'hidden field', 'Data_2021_desa_dtsen': 'hidden field', 'Data_2021_iddesa_dtsen': 'hidden field', 'Data_2021_iddesa_podes_2024': 'hidden field', 'Data_2021_ikg_2021': 'hidden field', 'Data_2021_ikg_2024': 'hidden field', });
lyr_IKG2021_3.set('fieldLabels', {'fid': 'hidden field', 'iddesa': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmdesa': 'inline label - visible with data', 'IKG 2021': 'inline label - visible with data', 'IKG 2024': 'hidden field', 'Data_2021_nmdesa': 'hidden field', 'Data_2021_ndbi': 'inline label - visible with data', 'Data_2021_elevation': 'inline label - visible with data', 'Data_2021_slope': 'inline label - visible with data', 'Data_2021_ntl': 'inline label - visible with data', 'Data_2021_ndvi': 'inline label - visible with data', 'Data_2021_poi_distance_economic': 'inline label - visible with data', 'Data_2021_poi_distance_health': 'inline label - visible with data', 'Data_2021_poi_distance_education': 'inline label - visible with data', 'Data_2021_prov_dtsen': 'hidden field', 'Data_2021_kab_dtsen': 'hidden field', 'Data_2021_kec_dtsen': 'hidden field', 'Data_2021_desa_dtsen': 'hidden field', 'Data_2021_iddesa_dtsen': 'hidden field', 'Data_2021_iddesa_podes_2024': 'hidden field', 'Data_2021_ikg_2021': 'hidden field', 'Data_2021_ikg_2024': 'hidden field', });
lyr_Estimasi2024denganModel2024_4.set('fieldLabels', {'fid': 'hidden field', 'iddesa': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmdesa': 'inline label - visible with data', 'IKG 2021': 'hidden field', 'IKG 2024': 'hidden field', 'Hasil_nmdesa': 'hidden field', 'Hasil_nmkec': 'hidden field', 'Hasil_nmkab': 'hidden field', 'Hasil_Estimasi 2021': 'hidden field', 'Hasil_Estimasi 2022': 'hidden field', 'Hasil_Estimasi 2023': 'hidden field', 'Hasil_Estimasi 2024': 'inline label - visible with data', });
lyr_Estimasi2024denganModel2021_5.set('fieldLabels', {'fid': 'hidden field', 'iddesa': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmdesa': 'inline label - visible with data', 'IKG 2021': 'hidden field', 'IKG 2024': 'hidden field', 'Hasil_nmdesa': 'hidden field', 'Hasil_nmkec': 'hidden field', 'Hasil_nmkab': 'hidden field', 'Hasil_Estimasi 2021': 'hidden field', 'Hasil_Estimasi 2022': 'hidden field', 'Hasil_Estimasi 2023': 'hidden field', 'Hasil_Estimasi 2024': 'inline label - visible with data', });
lyr_Estimasi2021denganModel2021_6.set('fieldLabels', {'fid': 'hidden field', 'iddesa': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmdesa': 'inline label - visible with data', 'IKG 2021': 'hidden field', 'IKG 2024': 'hidden field', 'Hasil_nmdesa': 'hidden field', 'Hasil_nmkec': 'hidden field', 'Hasil_nmkab': 'hidden field', 'Hasil_Estimasi 2021': 'inline label - visible with data', 'Hasil_Estimasi 2022': 'hidden field', 'Hasil_Estimasi 2023': 'hidden field', 'Hasil_Estimasi 2024': 'hidden field', });
lyr_Jateng_Kab_7.set('fieldLabels', {'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'ADM2_EN': 'inline label - visible with data', 'ADM2_PCODE': 'hidden field', 'ADM2_REF': 'hidden field', 'ADM2ALT1EN': 'hidden field', 'ADM2ALT2EN': 'hidden field', 'ADM1_EN': 'hidden field', 'ADM1_PCODE': 'hidden field', 'ADM0_EN': 'hidden field', 'ADM0_PCODE': 'hidden field', 'date': 'hidden field', 'validOn': 'hidden field', 'validTo': 'hidden field', '_errors': 'hidden field', 'Shape_Le_1': 'hidden field', 'Shape_Ar_1': 'hidden field', 'ADM2_EN_2': 'hidden field', 'ADM2_PCO_1': 'hidden field', 'ADM2_REF_2': 'hidden field', 'ADM2ALT1_1': 'hidden field', 'ADM2ALT2_1': 'hidden field', 'ADM1_EN_2': 'hidden field', 'ADM1_PCO_1': 'hidden field', 'ADM0_EN_2': 'hidden field', 'ADM0_PCO_1': 'hidden field', 'date_2': 'hidden field', 'validOn_2': 'hidden field', 'validTo_2': 'hidden field', });
lyr_Jateng_Kab_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});