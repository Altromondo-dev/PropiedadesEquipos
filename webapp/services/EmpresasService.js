sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService"
], function(oDataServices) {
	"use strict";

	return {

		LoadEmpresa : function(empresa, onSuccessCallback, onErrorCallback) {			
			var odataModel = oDataServices.getModel();
			odataModel.read("/NSEmpresasSet", {		
				filters: [
                    new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
                ],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}
	};
});