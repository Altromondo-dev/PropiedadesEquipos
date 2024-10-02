sap.ui.define([], function () {
	"use strict";
	return {
		getModel: function () {
			if (!this._model) {
				var mBaseUrl = sap.ui.getCore().getModel("appCurrentInfo").appUrl;
				var url = mBaseUrl + "/destinations/SAP_Gateway/sap/opu/odata/sap/Z_SCP_OPERACIONES_SRV/";
				//	var url = "/destinations/SAP_Gateway/sap/opu/odata/sap/Z_SCP_OPERACIONES_SRV";
				this._model = new sap.ui.model.odata.v2.ODataModel(url, {
					useBatch: false,
					metadataUrlParams: {
						"sap-language": "ES"
					},
					serviceUrlParams: {
						"sap-language": "ES"
					}
				});
			}
			return this._model;
		},

		getSet: function (set, successCallback, errorCallback, filters) {
			var odataModel = this.getModel();
			odataModel.read(set, {
				success: successCallback,
				error: errorCallback,
				filters: filters
			});
		},

		loadServiceModel: function (modelName, data) {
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