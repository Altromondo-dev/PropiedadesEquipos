sap.ui.define([
	"Transener/PropiedadesEquipos/services/oDataServices",
	"Transener/PropiedadesEquipos/utils/FioriComponentHelper"
], function(oDataServices, FioriComponentHelper) {
	"use strict";
	return {
		loadServices: function(onSuccessCallback, onErrorCallback) {
			var that = this;
			var oDataModel = oDataServices.getModel();
			oDataModel.read("/NovedadesSet", {
				success: function(res) {
					that.loadServiceModel("NovedadesSet", {
						"NovedadesSet": res.results
					});
				},
				error: function() {
					console.log("error:  " + error);
				}
			});
		},

		loadServiceModel: function(modelName, data) {
			var component = FioriComponentHelper.getComponent();
			var model = component.byId("App").getModel(modelName);
			if (!model) {
				model = new sap.ui.model.json.JSONModel();
				model.setSizeLimit(99999);
				component.byId("App").setModel(model, modelName);
			}

			model.setData(data);
		}
	};
});