sap.ui.jsfragment("Transener.PropiedadesEquipos.view.fragments.PropertiesDialog", {
	createContent: function (oController) {

		return new sap.m.Dialog({
			contentWidth: "70%",
			contentHeight: "90%",
			title: "Equipo",
			escapeHandler: function (oPromise) {
				oPromise.reject();
			},
			endButton: new sap.m.Button({
				text: "Cancelar",
				type: "Emphasized",
				press: [oController.cancelChanges, oController]
			}).addStyleClass("textBlue font-bold saptexth5"),
			beginButton: new sap.m.Button({
				text: "Guardar",
				type: "Emphasized",
				press: [oController.saveChanges, oController]
			}).addStyleClass("textBlue font-bold saptexth5"),
			content: [
				new sap.m.VBox({
					items: [
						new sap.m.Panel({
							content: [
								new sap.m.HBox({
									width: "80%",
									items: [
										new sap.m.Label({
											text: "Estación",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											})
										}),
										new sap.m.Input({
											value: "{EditPropertiesModel>/Ubicacion}",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											}),
											enabled: false
										}),
										new sap.m.ComboBox({
											width: "100%",
											placeholder: "Seleccione Estación",
											layoutData: new sap.m.FlexItemData({
												growFactor: 4,
												baseSize: "0"
											}),
											change: [oController.onSelectEstacion, oController],
											items: {
												path: "Estaciones>/Estaciones",
												template: new sap.ui.core.Item({
													key: "{Estaciones>Codigo}",
													text: "{Estaciones>Descripcion}"
												})
											},
											selectedKey: "{EditPropertiesModel>/Ubicacion}",
											enabled: "{/isNew}"
										})
									]
								}),
								new sap.m.HBox({
									width: "80%",
									items: [
										new sap.m.Label({
											text: "Tipo de Equipo",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											})
										}),
										new sap.m.Input({
											enabled: false,
											value: "{EditPropertiesModel>/Tipoequipo}",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											})
										}),
										new sap.m.ComboBox({
											layoutData: new sap.m.FlexItemData({
												growFactor: 4,
												baseSize: "0"
											}),
											placeholder: "Tipo de Equipo",
											width: "100%",
											change: [oController.changeEquiposFilter, oController],
											items: {
												path: "TiposEquipo>/TiposEquipo",
												template: new sap.ui.core.Item({
													key: "{TiposEquipo>Tipo}",
													text: "{TiposEquipo>Descripcion}"
												})
											},
											selectedKey: "{EditPropertiesModel>/Tipoequipo}",
											enabled: "{/isNew}"
										})
									]
								}),
								new sap.m.HBox({
									width: "80%",
									items: [
										new sap.m.Label({
											text: "Equipo",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											})
										}),
										new sap.m.Input({
											value: "{EditPropertiesModel>/Codigoequipo}",
											layoutData: new sap.m.FlexItemData({
												growFactor: 2,
												baseSize: "0"
											}),
											enabled: false
										}),
										new sap.m.ComboBox({
											width: "100%",
											placeholder: "Seleccione Equipo",
											enabled: "{EditPropertiesModel>/enableEquipo}",
											busy: "{Equipos>/Busy}",
											busyIndicatorDelay: 0,
											layoutData: new sap.m.FlexItemData({
												growFactor: 4,
												baseSize: "0"
											}),
											items: {
												path: "Equipos>/Equipos",
												template: new sap.ui.core.Item({
													key: "{Equipos>CodigoEquipo}",
													text: "{Equipos>DescEquipo}"
												})
											},
											change: [oController.onSelectEquipo, oController],
											selectedKey: "{EditPropertiesModel>/Codigoequipo}"
										})
									]
								}),
								new sap.m.HBox({
									width: "80%",
									items: [
										new sap.m.Label({
											text: "Descripción del Equipo",
											layoutData: new sap.m.FlexItemData({
												growFactor: 1,
												baseSize: "0"
											})
										}),
										new sap.m.Input({
											value: "{EditPropertiesModel>/Descripcion}",
											layoutData: new sap.m.FlexItemData({
												growFactor: 3,
												baseSize: "0"
											})
										})
									]
								})
							]
						}),
						new sap.m.TabContainer({
							items: [
								new sap.m.TabContainerItem({
									name: "Datos Generales",
									key: "DG",
									content: [
										new sap.m.Panel({
											content: [
												new sap.m.VBox({
													items: [

														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "Región",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 2,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	enabled: false,
																	value: "{EditPropertiesModel>/Region}",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 2,
																		baseSize: "0"
																	})
																}),
																new sap.m.ComboBox({
																	placeholder: "Tipo de Region",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 7,
																		baseSize: "0"
																	}),
																	items: {
																		path: "Regiones>/Regiones",
																		template: new sap.ui.core.Item({
																			key: "{Regiones>Codigo}",
																			text: "{Regiones>Descripcion}"
																		})
																	},
																	width: "100%",
																	selectedKey: "{EditPropertiesModel>/Region}"
																})
															]
														}),
														//
														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "Empresa",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 2,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	enabled: false,
																	value: "{EditPropertiesModel>/EmpresaInt}",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 2,
																		baseSize: "0"
																	})
																}),
																new sap.m.ComboBox({
																	placeholder: "Empresa",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 7,
																		baseSize: "0"
																	}),
																	items: {
																		path: "Empresas>/Empresas",
																		template: new sap.ui.core.Item({
																			key: "{Empresas>CodEmpresa}",
																			text: "{Empresas>Descripcion}"
																		})
																	},
																	width: "100%",
																	selectedKey: "{EditPropertiesModel>/EmpresaInt}"
																})
															]
														}),														
														//
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	}),
																	items: [
																		new sap.m.Label({
																			text: "Inicio de Actividad",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 1,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.DatePicker({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 1,
																				baseSize: "0"
																			}),
																			displayFormat: "dd/MM/yyyy",
																			dateValue: "{EditPropertiesModel>/Fechainicioactividad}",
																			enabled: "{/isNew}"
																		})
																	]
																}),
																new sap.m.HBox({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	}),
																	items: [
																		new sap.m.Label({
																			text: "Fin de Actividad",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 1,
																				baseSize: "0"
																			})
																		}).addStyleClass("padding-left"),
																		new sap.m.DatePicker({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 1,
																				baseSize: "0"
																			}),
																			displayFormat: "dd/MM/yyyy",
																			dateValue: "{EditPropertiesModel>/Fechafinactividad}"
																		})
																	]
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "{i18n>PtoCon}",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.ComboBox({
																	width: "100%",
																	placeholder: "Seleccione Pto. de Conexión",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 3,
																		baseSize: "0"
																	}),
																	items: [
																		new sap.ui.core.Item({
																			text: "Conexión de 132 kV",
																			key: "P1"
																		}),
																		new sap.ui.core.Item({
																			text: "Conexión de 220 kV",
																			key: "P2"
																		}),
																		new sap.ui.core.Item({
																			text: "Conexión de 33 kV",
																			key: "P3"
																		}),
																		new sap.ui.core.Item({
																			text: "Conexión de 13,2 kV",
																			key: "P4"
																		}),
																		new sap.ui.core.Item({
																			text: "Conexión de 500 kV",
																			key: "P5"
																		}),
																		new sap.ui.core.Item({
																			text: "Conexión de 66 kV",
																			key: "P6"
																		})
																	],
																	selectedKey: "{EditPropertiesModel>/PtoCon}"
																})
															]
														}),
													]
												})
											]
										})
									]
								}),
								new sap.m.TabContainerItem({
									name: "Particularidades",
									key: "prt",
									content: [
										new sap.m.Panel({
											content: [
												new sap.m.VBox({
													items: [
														new sap.m.HBox({
															items: [
																/*new sap.m.CheckBox({
																	text: "Línea Partida",
																	selected: "{EditPropertiesModel>/Lineapartida}"
																}),
																new sap.m.CheckBox({
																	text: "Maniobrable",
																	selected: "{EditPropertiesModel>/Maniobrable}"
																}),*/
																new sap.m.CheckBox({
																	text: "Regulado",
																	selected: "{EditPropertiesModel>/Regulado}"
																}),
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "Perteneciente a",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 5,
																		baseSize: "0"
																	}),
																	maxLength: 40,
																	value: "{EditPropertiesModel>/Perteneciente}"
																}),

															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "Tipo E.T.",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 5,
																		baseSize: "0"
																	}),
																	maxLength: 4,
																	value: "{EditPropertiesModel>/Tipoestacion}"
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Potencia",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			type: "Number",
																			maxLength: 5,
																			value: "{EditPropertiesModel>/Potencia}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Tensión/Corriente",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			maxLength: 20,
																			value: "{EditPropertiesModel>/Tension}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",
																		styleClass: "marginLeft10"
																	})
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Categoría",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.ComboBox({
																			width: "100%",
																			placeholder: "Seleccione Categoría",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			items: [
																				new sap.ui.core.Item({
																					text: "Categoría A",
																					key: "A"
																				}),
																				new sap.ui.core.Item({
																					text: "Categoría B",
																					key: "B"
																				}),
																				new sap.ui.core.Item({
																					text: "Categoría C",
																					key: "C"
																				})
																			],
																			selectedKey: "{EditPropertiesModel>/Clasepenalizacion}"
																		})

																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Long Líneas",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			maxLength: 5,
																			type: "Number",
																			value: "{EditPropertiesModel>/Longitudlineas}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",
																		styleClass: "marginLeft10"
																	})
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Extremos",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 3,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			enabled: false,
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0",
																				styleClass: "MrgRight"
																			}),
																			maxLength: 40,
																			value: "{EditPropertiesModel>/Extremoa}-{EditPropertiesModel>/Extremob}"
																		}),
																		new sap.m.ComboBox({
																			width: "100%",
																			placeholder: "Seleccione Extremo A",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0",
																				styleClass: "MrgRight"
																			}),
																			items: {
																				path: "ExtremosModel>/ExtremosModel",
																				template: new sap.ui.core.Item({
																					key: "{ExtremosModel>Stand}",
																					text: "{ExtremosModel>Ktext}"
																				})
																			},
																			selectedKey: "{EditPropertiesModel>/Extremoa}",
																		}),
																		new sap.m.ComboBox({
																			width: "100%",
																			placeholder: "Seleccione Extremo A",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			items: {
																				path: "ExtremosModel>/ExtremosModel",
																				template: new sap.ui.core.Item({
																					key: "{ExtremosModel>Stand}",
																					text: "{ExtremosModel>Ktext}"
																				})
																			},
																			selectedKey: "{EditPropertiesModel>/Extremob}",
																		})
																		/*	new sap.m.Input({
																				layoutData: new sap.m.FlexItemData({
																					growFactor: 4,
																					baseSize: "0",
																					styleClass: "MrgRight"
																				}),
																				maxLength: 40,
																				placceholder: "{i18n>extremoa}",
																				value: "{EditPropertiesModel>/Extremoa}"
																			}),
																			new sap.m.Input({
																				layoutData: new sap.m.FlexItemData({
																					growFactor: 4,
																					baseSize: "0"
																				}),
																				maxLength: 40,
																				placceholder: "{i18n>extremob}",
																				value: "{EditPropertiesModel>/Extremob}"
																			})*/
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Coef. de Reducción",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			type: "Number",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			value: "{EditPropertiesModel>/Coefreduc}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",

																	})
																}),
																new sap.m.HBox({
																	items: [],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",
																	})
																}),
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Nemo (Penalizaciones)",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			value: "{EditPropertiesModel>/Nemo}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",

																	})
																}),
																new sap.m.HBox({
																	items: [],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",
																	})
																}),
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.HBox({
																	items: [
																		new sap.m.Label({
																			text: "Region de Penalizaciones",
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 2,
																				baseSize: "0"
																			})
																		}),
																		new sap.m.Input({
																			layoutData: new sap.m.FlexItemData({
																				growFactor: 4,
																				baseSize: "0"
																			}),
																			value: "{EditPropertiesModel>/Regionpenalidades}"
																		})
																	],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",

																	})
																}),
																new sap.m.HBox({
																	items: [],
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0",
																	})
																}),
															]
														})
													]
												})
											]
										})
									]
								}),
								new sap.m.TabContainerItem({
									name: "Cammesa",
									key: "cam",
									content: [
										new sap.m.Panel({
											content: [
												new sap.m.VBox({
													items: [
														new sap.m.HBox({
															width: "50%",
															items: [
																new sap.m.Label({
																	text: "Código",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 2,
																		baseSize: "0"
																	}),
																	maxLength: 10,
																	value: "{EditPropertiesModel>/Nroequipocammesa}"
																})
															]
														}),
														new sap.m.HBox({
															items: [
																new sap.m.Label({
																	text: "Descripción",
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 1,
																		baseSize: "0"
																	})
																}),
																new sap.m.Input({
																	layoutData: new sap.m.FlexItemData({
																		growFactor: 5,
																		baseSize: "0"
																	}),
																	maxLength: 100,
																	value: "{EditPropertiesModel>/Descequipocammesa}"
																})
															]
														})
													]
												})
											]
										})
									]
								})
							]
						})
					]
				}).addStyleClass("sapUiSmallMargin")
			]
		}).addStyleClass("formDialog");

	}
});