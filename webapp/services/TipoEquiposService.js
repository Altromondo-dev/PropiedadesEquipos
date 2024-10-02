sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService",
	"sap/ui/model/odata/ODataUtils"
], function (oDataService, ODataUtils) {
	"use strict";
	return {
		LoadTipos: function (empresa, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			odataModel.read("/NSTipoEquipoSet", {
			//odataModel.read("/TipoEquipoSet", {
				filters: [
					new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
				],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}

	};
});