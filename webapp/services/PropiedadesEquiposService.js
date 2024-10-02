sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService",
	"sap/ui/model/odata/ODataUtils"
], function(oDataService, ODataUtils) {
	"use strict";
	return {
		
		LoadPropiedades: function (oFilters,onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			odataModel.read("/PropiedadesEquiposSet", {
				filters: oFilters,
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		create: function(element, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			odataModel.create("/PropiedadesEquiposSet", element, {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		update: function(element, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			var url = this.getPathUrl(element);
			odataModel.update(url, element, {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		getPathUrl : function(element){
			var url = "/PropiedadesEquiposSet" + "(Empresa='" + element.Empresa + "',Begda=" + ODataUtils.formatValue(element.Begda, "Edm.DateTime") +
				",Equipo='"+element.Equipo+"',Tipoequipo='"+element.Tipoequipo+"',Ubicacion='"+element.Ubicacion+"')";
			return url;
		}
	};
});