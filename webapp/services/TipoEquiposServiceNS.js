sap.ui.define([
	//helpers
	"Transener/PropiedadesEquipos/services/oDataService",
	//"Transener/PropiedadesEquipos/utils/AppManagementHelper"
], function (oDataService) {
	"use strict";

	return {
		_entitySet: "/TipoEquipoSet",
		
		loadTipoEquipo: function (empresa, onSuccessCallback, onErrorCallback) {
			var odataModel = oDataService.getModel();
			odataModel.read( "/TipoEquipoSet" , {
				//odataModel.read("/TipoEquipoSet", {
				filters: [
					new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)
				],
				success: onSuccessCallback,
				error: onErrorCallback
			});
		}

		// loadTipoEquipo: function (empresa, model) {
		// 	var aFilter = [new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, empresa)];
		// 	this.getTiposPromise(aFilter, model).then($.proxy(this.successGetTipos, this)).catch($.proxy(this.errorGetTipos, this));
		// },

		// getTiposPromise: function (aFilter, model) {
		// 	var that = this;
		// 	return new Promise((resolve, reject) => {
		// 		let entity = that._entitySet;
		// 		oDataService.getModel("TransenerOperaciones").read(entity, {
		// 			filters: aFilter,
		// 			success: function (data) {
		// 				data.model = model;
		// 				resolve(data);
		// 			},
		// 			error: function (error) {
		// 				reject(error);
		// 			}
		// 		});
		// 	});
		// },

		// successGetTipos: function (data) {
		// 	var aData = FormatHelper.removeResults(data);
		// 	var model = data.model;
		// 	if (model) {
		// 		model.setData({
		// 			TipoEquipo: aData
		// 		});
		// 	} else {
		// 		AppManagementHelper.getModel("TipoEquipoJsonModel").setData({
		// 			TipoEquipo: aData
		// 		});
		// 	}

		// },

		// errorGetTipos: function (error) {
		// 	//console.log("Error al cargar Equipos");
		// }

	};
});