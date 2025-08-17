var size = 0;
var placement = 'point';

var style_IKG2021_3 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Data_2021_ikg_2021");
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
    if (value >= 4.140000 && value <= 26.560000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,238,177,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 26.560000 && value <= 36.450000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,189,92,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 36.450000 && value <= 63.240000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,139,7,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    };

    return style;
};
