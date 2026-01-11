var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: false,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_jalan_1 = new ol.format.GeoJSON();
var features_jalan_1 = format_jalan_1.readFeatures(json_jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_1.addFeatures(features_jalan_1);
var lyr_jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_1, 
                style: style_jalan_1,
                popuplayertitle: 'jalan',
                interactive: false,
                title: '<img src="styles/legend/jalan_1.png" /> jalan'
            });
var format_titik2_2 = new ol.format.GeoJSON();
var features_titik2_2 = format_titik2_2.readFeatures(json_titik2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik2_2.addFeatures(features_titik2_2);
var lyr_titik2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik2_2, 
                style: style_titik2_2,
                popuplayertitle: 'titik 2',
                interactive: true,
                title: '<img src="styles/legend/titik2_2.png" /> titik 2'
            });
var format_titik_3 = new ol.format.GeoJSON();
var features_titik_3 = format_titik_3.readFeatures(json_titik_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik_3.addFeatures(features_titik_3);
var lyr_titik_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik_3, 
                style: style_titik_3,
                popuplayertitle: 'titik',
                interactive: true,
                title: '<img src="styles/legend/titik_3.png" /> titik'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_jalan_1.setVisible(true);lyr_titik2_2.setVisible(true);lyr_titik_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_jalan_1,lyr_titik2_2,lyr_titik_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalan_1.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_titik2_2.set('fieldAliases', {'no': 'no', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'ket': 'ket', 'foto': 'foto', });
lyr_titik_3.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalan_1.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_titik2_2.set('fieldImages', {'no': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'ket': 'TextEdit', 'foto': 'ExternalResource', });
lyr_titik_3.set('fieldImages', {'NO': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'KET': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalan_1.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_titik2_2.set('fieldLabels', {'no': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'ket': 'no label', 'foto': 'no label', });
lyr_titik_3.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_titik_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});