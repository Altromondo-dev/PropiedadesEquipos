sap.ui.jsview("Transener.PropiedadesEquipos.view.Main", {

	getControllerName: function () {
		return "Transener.PropiedadesEquipos.controller.Main";
	},
	createContent: function (oController) {
		var oPage = new sap.m.Page({
			//title: "{i18n>title}",
			showHeader: false,
			content: [
				new sap.m.FlexBox({
					items: [
						new sap.m.Panel({
							content: [
								new sap.m.Title({
									text: "{i18n>title}",
									textAlign: sap.ui.core.TextAlign.Left
								}).addStyleClass("textBlue font-bold saptexth3")
							]
						}).addStyleClass("customPanelTitle"),
						new sap.m.Panel({
							headerToolbar: new sap.m.Toolbar({
								content: [
									new sap.ui.core.Icon({
										src: "sap-icon://filter"
									}).addStyleClass("textBlue"),
									new sap.m.Title({
										titleStyle: sap.ui.core.TitleLevel.H1,
										level: sap.ui.core.TitleLevel.H1,
										text: "{i18n>Filtros}"
									}).addStyleClass("textBlue font-bold saptexth5")
								]
							}),
							expandable: true,
							expanded: true,
							content: [
								new sap.ui.layout.form.Form({
									editable: true,
									layout: new sap.ui.layout.form.ResponsiveGridLayout(),
									formContainers: [
										new sap.ui.layout.form.FormContainer({
											formElements: [

											]
										}),
										new sap.ui.layout.form.FormContainer({
											formElements: [
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "{i18n>tplnr}",
														layoutData: new sap.ui.layout.GridData({
															span: "L3 M3 S12",
															visibleOnSmall: false
														})
													}),
													fields: [
														new sap.m.isComboBox("Ubicacion", {
															width: "100%",
															selectedKey: "{PropiedadesFilterModel>/Ubicacion}",
															placeholder: "{i18n>tplnr}",
															change: [oController.onSearchFilter, oController],
															items: {
																path: "Estaciones>/Estaciones",
																template: new sap.ui.core.Item({
																	key: "{Estaciones>Codigo}",
																	//text: "{Estaciones>Descripcion}"
																	text: "{Estaciones>Codigo}-{Estaciones>Descripcion}"
																})
															},
															layoutData: new sap.ui.layout.GridData({
																span: "L8 M8 S12"
															})
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "{i18n>Tipoequipo}",
														layoutData: new sap.ui.layout.GridData({
															span: "L3 M3 S12",
															visibleOnSmall: false,
															linebreak: true
														})
													}),
													fields: [
														new sap.m.isComboBox("Tipoequipo", {
															width: "100%",
															selectedKey: "{PropiedadesFilterModel>/Tipoequipo}",
															placeholder: "{i18n>Tipoequipo}",
															change: [oController.onSearchFilter, oController],
															// items: {
															// 	path: "TiposEquipo>/TiposEquipo",
															// 	template: new sap.ui.core.Item({
															// 		key: "{TiposEquipo>Tipo}",
															// 		text: "{TiposEquipo>Tipo}"
															// 	})
															// },
															items: {
																path: "TipoEquipoJsonModel>/TipoEquipoJsonModel",
																template: new sap.ui.core.Item({
																	key: "{TipoEquipoJsonModel>Tipo}",
																	text: "{TipoEquipoJsonModel>Tipo}"
																})
															},
															layoutData: new sap.ui.layout.GridData({
																span: "L8 M8 S12"
															})
														})
													]
												}),
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "{i18n>Equipo}",
														layoutData: new sap.ui.layout.GridData({
															span: "L3 M3 S12",
															visibleOnSmall: false,
															linebreak: true
														})
													}),
													fields: [
														new sap.m.isComboBox({
															width: "100%",
															selectedKey: "{PropiedadesFilterModel>/Codigoequipo}",
															placeholder: "{i18n>Equipo}",
															change: [oController.onSearchFilter, oController],
															items: {
																path: "EquiposFilter>/EquiposFilter",
																template: new sap.ui.core.Item({
																	key: "{EquiposFilter>Codigo}",
																	//text: "{EquiposFilter>Descripcion}"
																	text: "{EquiposFilter>Codigo}-{EquiposFilter>Descripcion}"
																})
															},
															layoutData: new sap.ui.layout.GridData({
																span: "L8 M8 S12"
															})
														})
													]
												}),

												// new sap.ui.layout.form.FormElement({
												// 	label: new sap.m.Label({
												// 		text: "{i18n>Region}",
												// 		//QUE BUSQUE POR EL NUMERO DE CAMMESA
												// 		//text: "Descripciòn Cammesa",
												// 		layoutData: new sap.ui.layout.GridData({
												// 			span: "L3 M3 S12",
												// 			visibleOnSmall: false,
												// 			linebreak: true
												// 		})
												// 	}),
												// 	fields: [
												// 		new sap.m.isComboBox({
												// 			width: "100%",
												// 			selectedKey: "{PropiedadesFilterModel>/Region}",
												// 			placeholder: "{i18n>Region}",
												// 			change: [oController.onSearchFilter, oController],
												// 			items: {
												// 				path: "Regiones>/Regiones",
												// 				template: new sap.ui.core.Item({
												// 					key: "{Regiones>Codigo}",
												// 					//text: "{Regiones>Descripcion}"
												// 					text: "{Regiones>Codigo}"
												// 				})
												// 			},
												// 			layoutData: new sap.ui.layout.GridData({
												// 				span: "L8 M8 S12"
												// 			})
												// 		})
												// 	]
												// }),

												// new sap.ui.layout.form.FormElement({
												// 	label: new sap.m.Label({
												// 		text: "{i18n>begda}",
												// 		layoutData: new sap.ui.layout.GridData({
												// 			span: "L3 M3 S12",
												// 			visibleOnSmall: false,
												// 			linebreak: true
												// 		})
												// 	}),
												// 	fields: [
												// 		new sap.m.DatePicker({
												// 			id: this.createId("fromFilterPicker"),
												// 			dateValue: "{PropiedadesFilterModel>/Fechainicioactividad}",
												// 			displayFormat: "dd/MM/yyyy",
												// 			placeholder: "{i18n>desde}",
												// 			layoutData: new sap.ui.layout.GridData({
												// 				span: "L4 M4 S12"
												// 			}),
												// 			change: [oController.onSearchFilter, oController]
												// 		}).addStyleClass("customDatePicker")
												// 	]
												// }),
												// new sap.ui.layout.form.FormElement({
												// 	fields: [
												// 		new sap.m.DatePicker({
												// 			id: this.createId("toFilterPicker"),
												// 			dateValue: "{PropiedadesFilterModel>/Fechafinactividad}",
												// 			displayFormat: "dd/MM/yyyy",
												// 			placeholder: "{i18n>hasta}",
												// 			layoutData: new sap.ui.layout.GridData({
												// 				span: "L4 M4 S12"
												// 			}),
												// 			change: [oController.onSearchFilter, oController]
												// 		}).addStyleClass("customDatePicker")
												// 	]
												// }),
												//NEGREADA/////////////////////////////////
												new sap.ui.layout.form.FormElement({
													label: new sap.m.Label({
														text: "Codigo de Equipo",
														layoutData: new sap.ui.layout.GridData({
															span: "L3 M3 S12",
															visibleOnSmall: false,
															linebreak: true
														})
													}),
													fields: [
														new sap.m.SearchField({
															search: [oController.getSearchFilters, oController]
														})
													]
												}),

											]
										})
									]
								}).addStyleClass("sapUiTinyMarginBottom"),
							]
						}).addStyleClass("FilterPanel"),

						new sap.m.VBox({
							items: [
								new sap.m.Table({
									id: this.createId("propiedadesEquipos"),
									fixedLayout: false,
									mode: sap.m.ListMode.SingleSelectLeft,
									itemPress: oController.tableSelected,
									noDataText: "{i18n>NoInstruccionesAvailable}",
									busy: "{PropiedadesEquipos>/Busy}",
									growing: true,
									growingThreshold: 50,
									busyIndicatorDelay: 0,
									visible: {
										parts: [{
											path: "Device>/system"
										}],
										formatter: function (deviceSystem) {
											return (deviceSystem.desktop);
										}
									},
									columns: [
										new sap.m.Column({
											width: "auto",
											header: [
												new sap.m.Label({
													text: "{i18n>tplnr}"
												})
											]
										}),
										new sap.m.Column({
											width: "auto",
											header: [
												new sap.m.Label({
													text: "{i18n>Tipoequipo}"
												})
											]
										}),
										new sap.m.Column({
											width: "auto",
											header: [
												new sap.m.Label({
													text: "{i18n>Equipo}"
												})
											]
										}),
										new sap.m.Column({
											header: [
												new sap.m.Label({
													text: "{i18n>begda}"
												})
											]
										}),
										new sap.m.Column({
											header: [
												new sap.m.Label({
													text: "{i18n>endda}"
												})
											]
										}),
										/*	new sap.m.Column({
												header: [
													new sap.m.Label({
														text: "{i18n>puntocx}"
													})
												]
											}),*/
										// new sap.m.Column({
										// 	header: [
										// 		new sap.m.Label({
										// 			text: "{i18n>tension}"
										// 		})
										// 	]
										// }),
										// new sap.m.Column({
										// 	header: [
										// 		new sap.m.Label({
										// 			text: "{i18n>potencia}"
										// 		})
										// 	]
										// }),
										// new sap.m.Column({
										// 	header: [
										// 		new sap.m.Label({
										// 			text: "{i18n>Longitud}"
										// 		})
										// 	]
										// }),
										new sap.m.Column({
											header: [
												new sap.m.Label({
													text: "{i18n>equcamm}"
												})
											]
										}),
										// new sap.m.Column({
										// 	header: [
										// 		new sap.m.Label({
										// 			text: "{i18n>extremos}"
										// 		})
										// 	]
										// }),
										/*new sap.m.Column({
											header: [
												new sap.m.Label({
													text: "{i18n>maniobra}"
												})
											]
										}),*/
										/*	new sap.m.Column({
												header: [
													new sap.m.Label({
														text: "{i18n>pertenec}"
													})
												]
											}),
											new sap.m.Column({
												header: [
													new sap.m.Label({
														text: "{i18n>extremoa}"
													})
												]
											}),
											new sap.m.Column({
												header: [
													new sap.m.Label({
														text: "{i18n>extremob}"
													})
												]
											}),*/
										new sap.m.Column({
											header: [
												new sap.m.Label({
													text: "{i18n>desccammesa}"
												})
											]
										}),
										// new sap.m.Column({
										// 	header: [
										// 		new sap.m.Label({
										// 			text: "{i18n>region}"
										// 		})
										// 	]
										// })
									],
									items: {
										path: "PropiedadesEquipos>/PropiedadesEquipos",
										template: new sap.m.ColumnListItem({
											type: sap.m.ListType.Active,
											customData: [
												new sap.ui.core.CustomData({
													key: "estado",
													value: "{= ${PropiedadesEquipos>Estado} ? ${PropiedadesEquipos>Estado} : 'none'}",
													writeToDom: true
												})
											],
											cells: [
												new sap.m.Text({
													text: {
														parts: [{
															path: "PropiedadesEquipos>Ubicacion"
														}],
														formatter: function (Ubicacion) {
															return oController.getUbicaciones(Ubicacion);
														}
													}
												}),
												new sap.m.Text({
													text: {
														parts: [{
															path: "PropiedadesEquipos>Tipoequipo"
														}],
														formatter: function (Tipoequipo) {
															return oController.getTipoEquipo(Tipoequipo);
														}
													}
												}),
												new sap.m.Text({
													text: "{PropiedadesEquipos>Codigoequipo}-{PropiedadesEquipos>Descripcion}"

												}),
												new sap.m.Text({
													text: {
														parts: [{
															path: "PropiedadesEquipos>Fechainicioactividad"
														}],
														formatter: function (Fecha) {
															return oController.formatDate(Fecha);
														}
													}
												}),
												new sap.m.Text({
													text: {
														parts: [{
															path: "PropiedadesEquipos>Fechafinactividad"
														}],
														formatter: function (Fecha) {
															return oController.formatDate(Fecha);
														}

													}
												}),
												/*		new sap.m.Text({
															text: "{PropiedadesEquipos>Puntocx}"
														}),*/
												// new sap.m.Text({
												// 	text: "{PropiedadesEquipos>Tension}"
												// }),
												// new sap.m.Text({
												// 	text: "{PropiedadesEquipos>Potencia}"
												// }),
												// new sap.m.Text({
												// 	text: "{PropiedadesEquipos>Longitudlineas}"
												// }),
												/*	new sap.m.Text({
														text: "{PropiedadesEquipos>Clpenaliza}"
													}),*/
												new sap.m.Text({
													text: "{PropiedadesEquipos>Nroequipocammesa}"
												}),
												// new sap.m.Text({
												// 	text: "{PropiedadesEquipos>Extremos}"
												// }),
												/*	new sap.m.Text({
														text: "{PropiedadesEquipos>Maniobra}"
													}),
													new sap.m.Text({
														text: "{PropiedadesEquipos>Pertenec}"
													}),
													new sap.m.Text({
														text: "{PropiedadesEquipos>Extremoa}"
													}),
													new sap.m.Text({
														text: "{PropiedadesEquipos>Extremob}"
													}),*/
												new sap.m.Text({
													text: "{PropiedadesEquipos>Descequipocammesa}"
												}),
												// new sap.m.Text({
												// 	text: {
												// 		parts: [{path: "PropiedadesEquipos>Region"}],
												// 		formatter: function (Region) {
												// 			return oController.getRegiones(Region);
												// 		}
												// 	}
												// })
											]
										})
									}
								}).addStyleClass("customTable")
							]
						})
					],
					fitContainer: true,
					direction: sap.m.FlexDirection.Column
				}).addStyleClass("FlexPage")
			],
			footer: new sap.m.Toolbar("footer", {
				content: [
					new sap.m.HBox({
						width: "100%",
						justifyContent: sap.m.FlexJustifyContent.End,
						items: [
							new sap.m.Button({
								text: "{i18n>agregar}",

								icon: "sap-icon://add",
								press: [oController.onAdd, oController]
							}).addStyleClass("CustomButton buttonInverted"),
							new sap.m.Button({
								text: "{i18n>Editar}",
								//id: this.createId("myButton"),
								tooltip: "Seleccionar Checkbox",
								icon: "sap-icon://edit",
								press: [oController.onEdit, oController]
							}).addStyleClass("CustomButton m-button buttonInverted")
						]
					})
				]
			})
		});

		var app = new sap.m.App("myApp", {
			initialPage: "oPage"
		});
		app.addPage(oPage);
		return app;
	}

});