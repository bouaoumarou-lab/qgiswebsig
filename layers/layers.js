var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_forages_1 = new ol.format.GeoJSON();
var features_forages_1 = format_forages_1.readFeatures(json_forages_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_forages_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_forages_1.addFeatures(features_forages_1);
var lyr_forages_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_forages_1, 
                style: style_forages_1,
                popuplayertitle: 'forages',
                interactive: true,
                title: '<img src="styles/legend/forages_1.png" /> forages'
            });

lyr_communes_bf_0.setVisible(true);lyr_forages_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_forages_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', });
lyr_forages_1.set('fieldAliases', {'code_forag': 'code_forag', 'nom': 'nom', 'code_com': 'code_com', 'commune': 'commune', 'latitude': 'latitude', 'longitude': 'longitude', 'debit_m3h': 'debit_m3h', 'date_real': 'date_real', 'etat': 'etat', });
lyr_communes_bf_0.set('fieldImages', {'fid': '', 'code_com': '', 'nom': '', 'province': '', });
lyr_forages_1.set('fieldImages', {'code_forag': '', 'nom': '', 'code_com': '', 'commune': '', 'latitude': '', 'longitude': '', 'debit_m3h': '', 'date_real': '', 'etat': '', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'inline label - always visible', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'inline label - always visible', });
lyr_forages_1.set('fieldLabels', {'code_forag': 'inline label - always visible', 'nom': 'inline label - always visible', 'code_com': 'inline label - always visible', 'commune': 'inline label - always visible', 'latitude': 'inline label - always visible', 'longitude': 'inline label - always visible', 'debit_m3h': 'inline label - always visible', 'date_real': 'inline label - always visible', 'etat': 'inline label - always visible', });
lyr_forages_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});