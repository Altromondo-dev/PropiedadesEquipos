sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"Transener/PropiedadesEquipos/model/models",
	"Transener/PropiedadesEquipos/utils/FioriComponentHelper",
	"Transener/PropiedadesEquipos/components/isComboBox"
], function (UIComponent, Device, models, FioriComponentHelper, isComboBox) {
	"use strict";

	return UIComponent.extend("Transener.PropiedadesEquipos.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
		init: function () {
			FioriComponentHelper.setComponent(this);
			
			// call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// enable routing
			this.getRouter().initialize();

			// set the device model
			this.setModel(models.createDeviceModel(), "device");
		}
	});
});