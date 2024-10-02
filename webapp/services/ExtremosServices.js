sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService"
], function(oDataServices) {
	"use strict";

	return {

		LoadExtremos : function(empresa, onSuccessCallback, onErrorCallback) {			
			var odataModel = oDataServices.getModel();
			odataModel.read("/ExtremosPropiedadesSet", {		
				filters: [
                    new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
                ],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}
	};
});