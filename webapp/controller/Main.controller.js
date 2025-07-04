sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"Transener/PropiedadesEquipos/services/PropiedadesEquiposService",
	"Transener/PropiedadesEquipos/services/oDataService",
	"Transener/PropiedadesEquipos/services/EquiposServices",
	"Transener/PropiedadesEquipos/services/TipoEquiposService",
	"Transener/PropiedadesEquipos/services/RegionService",
	"Transener/PropiedadesEquipos/services/ExtremosServices",
	"Transener/PropiedadesEquipos/utils/MessageBoxHelper",
	"Transener/PropiedadesEquipos/services/EmpresasService",
	"Transener/PropiedadesEquipos/services/TipoEquiposServiceNS"
], function (Controller, PropiedadesEquiposService, oDataService, EquiposServices, TipoEquipoService, RegionService, ExtremosServices,
	MessageBoxHelper, EmpresasService, TipoEquiposServiceNS) {
	"use strict";

	return Controller.extend("Transener.PropiedadesEquipos.controller.Main", {

		getBaseURL: function () {
			
			var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");

			//var appId = this.getManifestEntry("/sap.app/id");
			var appPath = appId.replaceAll(".", "/");
			var appModulePath = jQuery.sap.getModulePath(appPath);

			var jsonModel = sap.ui.getCore().getModel("appCurrentInfo");
			//checks if the model exists
			if (!jsonModel) {
				jsonModel = new sap.ui.model.json.JSONModel();
				jsonModel.setSizeLimit(9999);
				jsonModel.appUrl = appModulePath;
				sap.ui.getCore().setModel(jsonModel, "appCurrentInfo");
				//initilializing = appModulePath; 
				jsonModel.setData({});
			}
			return appModulePath;
		},

		onInit: function () {
		
			var cUrl = this.getBaseURL();
			this.onInitModel();
			this.LoadRegionesModel();

			this.loadTiposEQ();
			this.loadPropiedadesExtremos();
			this.LoadEmpresas();
			this.loadTiposEquipos();
		},
		onInitModel: function () {
			var search = location.hash.split("?")[1];
			var url = new URL(location.origin + "?" + search);
			this.EmpresaURL = url.searchParams.get("Empresa");
			this.onLoadEstacionesModel();
			var model = new sap.ui.model.json.JSONModel();
			model.setSizeLimit(99999);
			this.getView().setModel(model, "EditPropertiesModel");

			var model2 = new sap.ui.model.json.JSONModel();
			model2.setSizeLimit(99999);
			this.getView().setModel(model2, "DescriptionsModel");


			var viewModel = new sap.ui.model.json.JSONModel();
			viewModel.setSizeLimit(99999);
			this.getView().setModel(viewModel);

			var equiposModel = new sap.ui.model.json.JSONModel();
			equiposModel.setSizeLimit(99999);
			this.getView().setModel(equiposModel, "Equipos");
			var PropiedadesFilterModel = new sap.ui.model.json.JSONModel();
			this.getView().setModel(PropiedadesFilterModel, "PropiedadesFilterModel");
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setProperty("/Busy", true);
			this.getView().setModel(oModel, "PropiedadesEquipos");

		},
		onLoadPropiedadesEquiposModel: function () {
			this.getView().getModel("PropiedadesEquipos").setProperty("/Busy", true);
			var oFilters = this._onGetFilter();
			PropiedadesEquiposService.LoadPropiedades(oFilters,
				jQuery.proxy(this.onSuccessLoadPropiedades, this),
				jQuery.proxy(this.onErrorLoadPropiedades, this)
			);
		},
		onSuccessLoadPropiedades: function (data) {
			var PropiedadesEquipos = data.results;
			for (var row in PropiedadesEquipos) {
				PropiedadesEquipos[row].Fechainicioactividad = this.getFormateDate(PropiedadesEquipos[row].Fechainicioactividad);
				PropiedadesEquipos[row].Fechafinactividad = this.getFormateDate(PropiedadesEquipos[row].Fechafinactividad);
				PropiedadesEquipos[row].Regulado = PropiedadesEquipos[row].Regulado == "R";
			}
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				PropiedadesEquipos: PropiedadesEquipos
			});
			this.getView().setModel(oModel, "PropiedadesEquipos");
			this.getView().getModel("EditPropertiesModel").setProperty("/enableEquipo", true);
			this.getView().getModel("PropiedadesEquipos").setProperty("/Busy", false);
		},
		onErrorLoadPropiedades: function () { },
		getFormateDate: function (date) {
			if (date)
				var date = new Date(date.getTime() + date.getTimezoneOffset() * 60 * 1000);
			return date;
		},
		onLoadEstacionesModel: function () {
			var that = this;
			//oDataService.getSet("/EstacionesSet", function (data) {
			oDataService.getSet("/NSUbicacionesSet", function (data) {
				var model = new sap.ui.model.json.JSONModel({
					Estaciones: data.results
				});
				model.setSizeLimit(9999);
				that.getView().setModel(model, "Estaciones");
				that.onLoadPropiedadesEquiposModel();
			}, function () { }, [new sap.ui.model.Filter({
				path: "Empresa",
				operator: sap.ui.model.FilterOperator.EQ,
				value1: that.EmpresaURL
			})]);
		},
		LoadRegionesModel: function () {
			var empresa = this.EmpresaURL;
			RegionService.LoadRegiones(empresa,
				jQuery.proxy(this.onSuccessRegion, this),
				jQuery.proxy(this.onErrorRegion, this)
			);
		},
		onSuccessRegion: function (data) {
			var Regiones = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				Regiones: Regiones
			});
			this.getView().setModel(oModel, "Regiones");
		},
		onErrorRegion: function (error) { },
		loadPropiedadesExtremos: function () {
			var empresa = this.EmpresaURL;
			ExtremosServices.LoadExtremos(empresa,
				jQuery.proxy(this.onSuccessExtremos, this),
				jQuery.proxy(this.onErrorExtremos, this)
			);
		},
		onSuccessExtremos: function (data) {
			var ExtremosModel = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				ExtremosModel: ExtremosModel
			});
			this.getView().setModel(oModel, "ExtremosModel");
		},
		onErrorExtremos: function () { },
		getSearchFilters: function (query) {
			var sSearchCriteria = query.getParameter("query").toUpperCase();
			if (sSearchCriteria != 0) {
				var aFilters = [];
				aFilters.push(new sap.ui.model.Filter("Codigoequipo", sap.ui.model.FilterOperator.EQ, sSearchCriteria));
				// aFilters.push(new sap.ui.model.Filter("Descripcion", sap.ui.model.FilterOperator.EQ, sSearchCriteria));
				var oFilter = new sap.ui.model.Filter({
					filters: aFilters,
					and: true
				});
				this.getView().byId("propiedadesEquipos").getBinding("items").filter(oFilter);
			} else {
				this.getView().byId("propiedadesEquipos").getBinding("items").filter(oFilter);
			}

		},
		loadTiposEQ: function () {
			var empresa = this.EmpresaURL;
			TipoEquipoService.LoadTipos(empresa,
				jQuery.proxy(this.onSuccessTipos, this),
				jQuery.proxy(this.onErrorTipos, this)
			);
		},
		onSuccessTipos: function (data) {
			var TiposEquipo = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				TiposEquipo: TiposEquipo
			});
			this.getView().setModel(oModel, "TiposEquipo");
		},
		onErrorTipos: function (error) { },
		_onGetFilter: function () {
			//	var FilterModel = this.getView().getModel("PropiedadesFilterModel").getData();

			/*	for(var row in FilterModel){
					oFilter.push(new sap.ui.model.Filter(row, sap.ui.model.FilterOperator.EQ, FilterModel[row]));
				}*/
			var oFilter = [];
			oFilter.push(new sap.ui.model.Filter("Empresa", sap.ui.model.FilterOperator.EQ, this.EmpresaURL));
			return oFilter;
		},
		onClear: function () {
			this.getView().getModel("PropiedadesFilterModel").setData({});
		},
		onAdd: function () {
			if (this.dialog) {
				this.dialog.open();
			} else {
				var a = sap.ui.jsfragment(
					"Transener.PropiedadesEquipos.view.fragments.PropertiesDialog",
					this
				);
				this.getView().addDependent(a);
				a.open();
				this.dialog = a;
			}
			this.getView().getModel().setProperty("/isNew", true);
			var data = {
				"enableEquipo": false,
				"Empresa": this.EmpresaURL,
				"Longitudlineas": 0,
				"Tension": "0",
				"Potencia": 0,
				"Coefreduc": 0,
				"Extremoa": "",
				"Extremob": ""
			};
			this.getView().getModel("EditPropertiesModel").setData(data);
		},
		onEdit: function (evt) {
			var item = this.byId("propiedadesEquipos").getSelectedItem();
			var that = this;
			dataItem();
			dataDialog();

			function dataDialog() {
				if (that.dialog) {
					that.dialog.open();
					//				console.log("se estaria abriendo con contenido");
				} else {
					//				console.log("se estaria  abriendo sin contenido");
					var a = sap.ui.jsfragment(
						"Transener.PropiedadesEquipos.view.fragments.PropertiesDialog",
						that
					);
					that.getView().addDependent(a);
					a.open();
					that.dialog = a;
				}

			}

			//}

			//var item = this.byId("propiedadesEquipos").getSelectedItem();
			var obj = item.getBindingContext("PropiedadesEquipos").getObject();
			this.getView().getModel("EditPropertiesModel").setData(obj);
			this.getView().getModel().setProperty("/isNew", false);
			this.getView().getModel("EditPropertiesModel").setProperty("/enableEquipo", false);
			this.changeEquiposFilter();

			function dataItem(evt) {
				if (!item) {
					// var oToolTip = new sap.ui.core.TooltipBase({
					//               text: "prueba"
					//      });
					//               that.getView().byId("myButton").setTooltip(oToolTip);
					evt.preventDefault();
					return null;
				} else {
					//console.log("viene bien");
				}
			}

		},

		formatDate: function (date) {
			var dateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
				pattern: "dd/MM/yyyy"
			});
			if (!date) {
				return null;
			}
			return dateFormat.format(date);
		},

		tableSelected: function (evt) {
			evt.getSource().setSelectedItem(evt.getParameters().listItem);
		},

		changeEquiposFilter: function () {
			if (this.getView().getModel().getData().isNew) {
				this.getView().getModel("EditPropertiesModel").setProperty("/Descripcion", "");
			}
			var PropertiesModel = this.getView().getModel("EditPropertiesModel").getData();
			var descriptionsModel = this.getView().getModel("DescriptionsModel").getData();
			var equiposModel = this.getView().getModel("Equipos");
			equiposModel.setData({
				Equipos: [],
				Busy: true
			});
			var empresa = this.EmpresaURL;
			EquiposServices.loadAllEquipos(empresa, PropertiesModel.Tipoequipo, descriptionsModel.Estacion,
				jQuery.proxy(this.onSuccessEquipos, this),
				jQuery.proxy(this.onErrorEquipos, this)
			);
		},

		onSuccessEquipos: function (data) {
			var Equipos = data.results;
			var equiposModel = this.getView().getModel("Equipos");
			equiposModel.setData({
				Equipos: Equipos,
				Busy: false,
			});
			if (this.getView().getModel().getData().isNew)
				this.getView().getModel("EditPropertiesModel").setProperty("/enableEquipo", true);

		},

		onErrorEquipos: function () { },

		cancelChanges: function (evt) {
			this.getView().getModel("EditPropertiesModel").setData({});
			if (this.getView().getModel("Equipos")) {
				this.getView().getModel("Equipos").setData({
					Equipos: []
				});
			}
			this.getView().getModel("EditPropertiesModel").setData({});
			this.dialog.close();
		},
		saveChanges: function (evt) {
			var changes = this.getView().getModel("EditPropertiesModel").getData();
			var isNew = this.getView().getModel().getData().isNew;
			if (!changes.Fechainicioactividad) {
				MessageBoxHelper.showAlert("Error", "Tiene que completar el campo de fecha de inicio");
				return;
			}
			// FIX GQ 4/7
			[
				"enableEquipo",
				"DesdeReg",
				"RegionDesde",
				"RegionHasta",
				"CatLinea",
				"Kmlineassur",
				"Kmlineasnorte",
				"Kmlineascentroeste",
				"Elemento",
				"Observaciones",
				"UserMod",
				"FechaMod",
				"HoraMod",
				"Kostl",
				"Prctr",
				"RenOPen",
				"DescNemo",
				"Coeficiente",
				"Hastacoeficiente"
			  ].forEach(key => delete changes[key]);
			  

			changes.Coefreduc = parseFloat(changes.Coefreduc).toFixed(2);
			changes.Longitudlineas = parseFloat(changes.Longitudlineas).toFixed(2);
			changes.Potencia = parseFloat(changes.Potencia).toFixed(2);
			changes.Extremos = changes.Extremoa + "-" + changes.Extremob;
			changes.EmpresaInt = changes.EmpresaInt;
			changes.Desde = changes.Fechainicioactividad;
			changes.Hasta = changes.Fechafinactividad;
			changes.Regulado = changes.Regulado ? "R" : "N";
			PropiedadesEquiposService.create(changes,
				jQuery.proxy(this.onSuccessCreatePE, this),


				///OJO REVISAR TABLA SE FORZO GQ
				jQuery.proxy(this.onSuccessCreatePE, this)
			);
		},
		onSuccessCreatePE: function () {
			this.dialog.close();
			var isNew = this.getView().getModel().getData().isNew;
			if (isNew)
				MessageBoxHelper.showAlert("AltaEquipo", "RegistroCompletado");
			else
				MessageBoxHelper.showAlert("ActualizacionEquipo", "ActualizacionCompletado");
			this.getView().getModel("EditPropertiesModel").setData({});
			this.onLoadPropiedadesEquiposModel();
		},
		onErrorCallback: function () { },
		getRegiones: function (RegionId) {
			if (this.getView().getModel("Regiones")) {
				var Regiones = this.getView().getModel("Regiones").getData().Regiones;
				for (var row in Regiones) {
					if (Regiones[row].Codigo == RegionId) {
						return Regiones[row].Descripcion;
					}
				}
			}
		},
		getUbicaciones: function (UbicacionId) {
			if (this.getView().getModel("Estaciones")) {
				var Estaciones = this.getView().getModel("Estaciones").getData().Estaciones;
				for (var row in Estaciones) {
					if (Estaciones[row].Codigo == UbicacionId) {
						return Estaciones[row].Codigo;
					}
				}
			}
		},
		getTipoEquipo: function (TEquipoId) {
			if (this.getView().getModel("TiposEquipo")) {
				var TiposEquipo = this.getView().getModel("TiposEquipo").getData().TiposEquipo;
				for (var row in TiposEquipo) {
					if (TiposEquipo[row].Tipo == TEquipoId) {
						return TiposEquipo[row].Tipo;
					}
				}
			}
		},
		onSearchFilter: function (oEvent) {
			var FilterModel = this.getView().getModel("PropiedadesFilterModel").getData();
			var tblPropEquip = this.getView().byId("propiedadesEquipos").getBinding("items");
			var oFilter = [];
			for (var row in FilterModel) {
				if (FilterModel[row] != "" && FilterModel[row] != null)
					oFilter.push(new sap.ui.model.Filter(row, sap.ui.model.FilterOperator.EQ, FilterModel[row]));
			}
			tblPropEquip.filter(oFilter);
			var controlId = oEvent.getSource().getId();
			if (controlId == "Tipoequipo" || controlId == "Ubicacion")
				this.onSearchEquipo();
		},
		onSearchEquipo: function () {
			var FilterModel = this.getView().getModel("PropiedadesFilterModel").getData();
			var empresa = this.EmpresaURL;
			if (FilterModel.Ubicacion != "" && FilterModel.Tipoequipo != "" && typeof (FilterModel.Ubicacion) != "undefined" && typeof (
				FilterModel.Tipoequipo) != "undefined")
				EquiposServices.LoadEquipos(empresa, FilterModel.Tipoequipo, FilterModel.Ubicacion,
					jQuery.proxy(this.onSuccessFilterEquipos, this),
					jQuery.proxy(this.onErrorEquipos, this)
				);
		},
		onSuccessFilterEquipos: function (data) {
			var EquiposFilter = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				EquiposFilter: EquiposFilter
			});
			this.getView().setModel(oModel, "EquiposFilter");
		},
		onSelectEquipo: function (oEvent) {
			var oDesciption = oEvent.getSource().getValue();
			this.getView().getModel("EditPropertiesModel").setProperty("/Descripcion", oDesciption);
		},

		onSelectEstacion: function (oEvent) {
			var oDesciption = oEvent.getSource().getSelectedItem().getBindingContext("Estaciones").getObject().Estacion;
			this.getView().getModel("DescriptionsModel").setProperty("/Estacion", oDesciption);
		},
		LoadEmpresas: function () {
			var empresa = this.EmpresaURL;
			EmpresasService.LoadEmpresa(empresa,
				jQuery.proxy(this.onSuccessEmpresa, this),
				jQuery.proxy(this.onErrorEmpresa, this)
			);
		},
		onSuccessEmpresa: function (data) {
			var Empresas = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				Empresas: Empresas
			});
			this.getView().setModel(oModel, "Empresas");
		},
		onErrorEmpresa: function (error) { },
		loadTiposEquipos: function () {
			var empresa = this.EmpresaURL;
			TipoEquiposServiceNS.loadTipoEquipo(empresa,
				jQuery.proxy(this.onSuccessloadTipoEq, this),
				jQuery.proxy(this.onErrorloadTipoEq, this)
			);
		},
		onSuccessloadTipoEq: function (data) {
			var TiposEquipo = data.results;
			var oModel = new sap.ui.model.json.JSONModel();
			oModel.setSizeLimit(99999);
			oModel.setData({
				TipoEquipoJsonModel: TiposEquipo
			});
			this.getView().setModel(oModel, "TipoEquipoJsonModel");
		},
		onErrorloadTipoEq: function (error) { },
	});

});