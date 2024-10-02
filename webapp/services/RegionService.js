sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService"
], function(oDataServices) {
	"use strict";

	return {

		LoadRegiones : function(empresa, onSuccessCallback, onErrorCallback) {			
			var odataModel = oDataServices.getModel();
			odataModel.read("/NSRegionesSet", {		
				filters: [
                    new sap.ui.model.Filter("Sociedad", sap.ui.model.FilterOperator.EQ, empresa)
                ],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}
	};
});