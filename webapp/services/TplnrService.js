sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService"
], function(oDataService) {
	"use strict";
	return {
		LoadTplnrSet: function (onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			odataModel.read("UbicacionesTecnicasSet", {
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}
	};
});