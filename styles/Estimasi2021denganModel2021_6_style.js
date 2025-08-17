var size = 0;
var placement = 'point';

var style_Estimasi2021denganModel2021_6 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Hasil_Estimasi 2021");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    if (value >= 21.182000 && value <= 26.300000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,238,177,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 26.300000 && value <= 35.700000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,189,92,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 35.700000 && value <= 42.702766) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,139,7,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    };

    return style;
};
