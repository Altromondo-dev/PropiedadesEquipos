sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataService"
], function (oDataServices) {
	"use strict";
	return {
		LoadEquipos: function (empresa, tipo, estacion, onSuccessCallback, onErrorCallback) {

			var oFilter = [];
			oFilter.push(new sap.ui.model.Filter("IEmpresa", sap.ui.model.FilterOperator.EQ, empresa));
			oFilter.push(new sap.ui.model.Filter("IEqart", sap.ui.model.FilterOperator.EQ, tipo));
			oFilter.push(new sap.ui.model.Filter("Estacion", sap.ui.model.FilterOperator.EQ, estacion));

			var odataModel = oDataServices.getModel();
			odataModel.read("/NSEquiposSet", {
				filters: oFilter,
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
		
		loadAllEquipos: function (empresa, tipo, estacion, onSuccessCallback, onErrorCallback) {

			var oFilter = [];
			//oFilter.push(new sap.ui.model.Filter("IEmpresa", sap.ui.model.FilterOperator.EQ, empresa));
			oFilter.push(new sap.ui.model.Filter("TipoEquipo", sap.ui.model.FilterOperator.EQ, tipo));
			oFilter.push(new sap.ui.model.Filter("Estacion", sap.ui.model.FilterOperator.EQ, estacion));

			var odataModel = oDataServices.getModel();
			odataModel.read("/EquiposSet", {
				filters: oFilter,
				success: onSuccessCallback,
				error: onErrorCallback
			});
		},
	};
});