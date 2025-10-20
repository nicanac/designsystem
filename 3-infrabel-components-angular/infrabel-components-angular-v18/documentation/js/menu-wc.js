'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">infrabel-components-angular documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter additional">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#additional-pages"'
                            : 'data-bs-target="#xs-additional-pages"' }>
                            <span class="icon ion-ios-book"></span>
                            <span>Additional documentation</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="additional-pages"' : 'id="xs-additional-pages"' }>
                                    <li class="link ">
                                        <a href="additional-documentation/top-navigation.html" data-type="entity-link" data-context-id="additional">Top navigation</a>
                                    </li>
                                    <li class="link ">
                                        <a href="additional-documentation/icons.html" data-type="entity-link" data-context-id="additional">Icons</a>
                                    </li>
                                    <li class="link ">
                                        <a href="additional-documentation/primeng-components.html" data-type="entity-link" data-context-id="additional">PrimeNG components</a>
                                    </li>
                                    <li class="chapter inner">
                                        <a data-type="chapter-link" href="additional-documentation/styles.html" data-context-id="additional">
                                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#additional-page-7183008a9d923384d98fccc3753fa6f49b7096646999b4f405d5c2e08e0deade8ae6ace2e314e1fba71bc49de2ef5f98eeb6fed2229b8f13c037b07964d48355"' : 'data-bs-target="#xs-additional-page-7183008a9d923384d98fccc3753fa6f49b7096646999b4f405d5c2e08e0deade8ae6ace2e314e1fba71bc49de2ef5f98eeb6fed2229b8f13c037b07964d48355"' }>
                                                <span class="link-name">Styles</span>
                                                <span class="icon ion-ios-arrow-down"></span>
                                            </div>
                                        </a>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="additional-page-7183008a9d923384d98fccc3753fa6f49b7096646999b4f405d5c2e08e0deade8ae6ace2e314e1fba71bc49de2ef5f98eeb6fed2229b8f13c037b07964d48355"' : 'id="xs-additional-page-7183008a9d923384d98fccc3753fa6f49b7096646999b4f405d5c2e08e0deade8ae6ace2e314e1fba71bc49de2ef5f98eeb6fed2229b8f13c037b07964d48355"' }>
                                            <li class="link for-chapter2">
                                                <a href="additional-documentation/styles/layout.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Layout</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/layout/sidebar-layout.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Sidebar layout</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/layout/centred-layout.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Centred layout</a>
                                            </li>
                                            <li class="link for-chapter2">
                                                <a href="additional-documentation/styles/utility-classes.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Utility classes</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/border-radius.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Border radius</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/colors.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Colors</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/flags.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Flags</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/flex.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Flex</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/grid.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Grid</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/hidden-elements.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Hidden elements</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/media-query-prefixes.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Media query prefixes</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/spacing.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Spacing</a>
                                            </li>
                                            <li class="link for-chapter3">
                                                <a href="additional-documentation/styles/utility-classes/typography.html" data-type="entity-link" data-context="sub-entity" data-context-id="additional">Typography</a>
                                            </li>
                                        </ul>
                                    </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/ActionMenuComponent.html" data-type="entity-link" >ActionMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppnameLogoComponent.html" data-type="entity-link" >AppnameLogoComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BaseMenuComponent.html" data-type="entity-link" >BaseMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BaseMenuOverlayComponent.html" data-type="entity-link" >BaseMenuOverlayComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BaseOverlayPanelWrapperComponent.html" data-type="entity-link" >BaseOverlayPanelWrapperComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BreadcrumbComponent.html" data-type="entity-link" >BreadcrumbComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BurgerComponent.html" data-type="entity-link" >BurgerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CalendarComponent.html" data-type="entity-link" >CalendarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CatalogComponent.html" data-type="entity-link" >CatalogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CircleStepperComponent.html" data-type="entity-link" >CircleStepperComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DataTagComponent.html" data-type="entity-link" >DataTagComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DefaultErrorPageComponent.html" data-type="entity-link" >DefaultErrorPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/Error401PageComponent.html" data-type="entity-link" >Error401PageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/Error404PageComponent.html" data-type="entity-link" >Error404PageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/Error500PageComponent.html" data-type="entity-link" >Error500PageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/Error504PageComponent.html" data-type="entity-link" >Error504PageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IconComponent.html" data-type="entity-link" >IconComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InfErrorPageComponent.html" data-type="entity-link" >InfErrorPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InfTableActionComponent.html" data-type="entity-link" >InfTableActionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InputWrapperComponent.html" data-type="entity-link" >InputWrapperComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LanguageSwitchComponent.html" data-type="entity-link" >LanguageSwitchComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LinkComponent.html" data-type="entity-link" >LinkComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LoaderComponent.html" data-type="entity-link" >LoaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MegaMenuComponent.html" data-type="entity-link" >MegaMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MegaMenuMobileComponent.html" data-type="entity-link" >MegaMenuMobileComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NavComponent.html" data-type="entity-link" >NavComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PasswordComponent.html" data-type="entity-link" >PasswordComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PhoneInputComponent.html" data-type="entity-link" >PhoneInputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PushNotificationsComponent.html" data-type="entity-link" >PushNotificationsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SearchBarComponent.html" data-type="entity-link" >SearchBarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SearchNavComponent.html" data-type="entity-link" >SearchNavComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ShoppingBasketComponent.html" data-type="entity-link" >ShoppingBasketComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SideMenuComponent.html" data-type="entity-link" >SideMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SymbolComponent.html" data-type="entity-link" >SymbolComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableFilterComponent.html" data-type="entity-link" >TableFilterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableHeaderComponent.html" data-type="entity-link" >TableHeaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableTristateCheckboxComponent.html" data-type="entity-link" >TableTristateCheckboxComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TagSetChoiceComponent.html" data-type="entity-link" >TagSetChoiceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TagSetEditComponent.html" data-type="entity-link" >TagSetEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ThemeSwitchComponent.html" data-type="entity-link" >ThemeSwitchComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToastComponent.html" data-type="entity-link" >ToastComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UploadComponent.html" data-type="entity-link" >UploadComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UserMenuComponent.html" data-type="entity-link" >UserMenuComponent</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#directives-links"' :
                                'data-bs-target="#xs-directives-links"' }>
                                <span class="icon ion-md-code-working"></span>
                                <span>Directives</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="directives-links"' : 'id="xs-directives-links"' }>
                                <li class="link">
                                    <a href="directives/AddTabDirective.html" data-type="entity-link" >AddTabDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/AutocompleteDirective.html" data-type="entity-link" >AutocompleteDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/CalendarDirective.html" data-type="entity-link" >CalendarDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/CarouselDirective.html" data-type="entity-link" >CarouselDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/CounterDirective.html" data-type="entity-link" >CounterDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DatesBetweenDirective.html" data-type="entity-link" >DatesBetweenDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DatesRangeDirective.html" data-type="entity-link" >DatesRangeDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/EnvDirective.html" data-type="entity-link" >EnvDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/FallbackImageDirective.html" data-type="entity-link" >FallbackImageDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/FileUploadDragDropDirective.html" data-type="entity-link" >FileUploadDragDropDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/FilterDirective.html" data-type="entity-link" >FilterDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/FixedScrollbarDirective.html" data-type="entity-link" >FixedScrollbarDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/InfBadgeDirective.html" data-type="entity-link" >InfBadgeDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/InfTemplateDirective.html" data-type="entity-link" >InfTemplateDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/LabelTextDirective.html" data-type="entity-link" >LabelTextDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/OverlayDirective.html" data-type="entity-link" >OverlayDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/PaginatorDirective.html" data-type="entity-link" >PaginatorDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/PopupDialogSeverityDirective.html" data-type="entity-link" >PopupDialogSeverityDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/ReorderableRowDirective.html" data-type="entity-link" >ReorderableRowDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/ScrollDetectDirective.html" data-type="entity-link" >ScrollDetectDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/SliderDirective.html" data-type="entity-link" >SliderDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/StepperDirective.html" data-type="entity-link" >StepperDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/SwipeDirective.html" data-type="entity-link" >SwipeDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/TabViewDirective.html" data-type="entity-link" >TabViewDirective</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/ChangeData.html" data-type="entity-link" >ChangeData</a>
                            </li>
                            <li class="link">
                                <a href="classes/InfUtils.html" data-type="entity-link" >InfUtils</a>
                            </li>
                            <li class="link">
                                <a href="classes/LocalPhoneUtils.html" data-type="entity-link" >LocalPhoneUtils</a>
                            </li>
                            <li class="link">
                                <a href="classes/TagSet.html" data-type="entity-link" >TagSet</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/DatesValidatorService.html" data-type="entity-link" >DatesValidatorService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GlobalErrorHandler.html" data-type="entity-link" >GlobalErrorHandler</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LanguageService.html" data-type="entity-link" >LanguageService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MenuState.html" data-type="entity-link" >MenuState</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/OverlayMenuState.html" data-type="entity-link" >OverlayMenuState</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ThemeSwitchService.html" data-type="entity-link" >ThemeSwitchService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interceptors-links"' :
                            'data-bs-target="#xs-interceptors-links"' }>
                            <span class="icon ion-ios-swap"></span>
                            <span>Interceptors</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="interceptors-links"' : 'id="xs-interceptors-links"' }>
                            <li class="link">
                                <a href="interceptors/ErrorInterceptor.html" data-type="entity-link" >ErrorInterceptor</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AppLanguages.html" data-type="entity-link" >AppLanguages</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Breadcrumb.html" data-type="entity-link" >Breadcrumb</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Country.html" data-type="entity-link" >Country</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CssEnvVar.html" data-type="entity-link" >CssEnvVar</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ErrorDataModel.html" data-type="entity-link" >ErrorDataModel</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FileRenameEvent.html" data-type="entity-link" >FileRenameEvent</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FilterConfig.html" data-type="entity-link" >FilterConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InfMenuItem.html" data-type="entity-link" >InfMenuItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InfTableActionItem.html" data-type="entity-link" >InfTableActionItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InProgressFile.html" data-type="entity-link" >InProgressFile</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LanguageOption.html" data-type="entity-link" >LanguageOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LinkData.html" data-type="entity-link" >LinkData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Notification.html" data-type="entity-link" >Notification</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ShoppingBasketItem.html" data-type="entity-link" >ShoppingBasketItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Tag.html" data-type="entity-link" >Tag</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TagChoice.html" data-type="entity-link" >TagChoice</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UploadFile.html" data-type="entity-link" >UploadFile</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/User.html" data-type="entity-link" >User</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#pipes-links"' :
                                'data-bs-target="#xs-pipes-links"' }>
                                <span class="icon ion-md-add"></span>
                                <span>Pipes</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="pipes-links"' : 'id="xs-pipes-links"' }>
                                <li class="link">
                                    <a href="pipes/DatesRangePipe.html" data-type="entity-link" >DatesRangePipe</a>
                                </li>
                                <li class="link">
                                    <a href="pipes/FilterNavPipe.html" data-type="entity-link" >FilterNavPipe</a>
                                </li>
                                <li class="link">
                                    <a href="pipes/FirstCapPipe.html" data-type="entity-link" >FirstCapPipe</a>
                                </li>
                                <li class="link">
                                    <a href="pipes/HighlightACPipe.html" data-type="entity-link" >HighlightACPipe</a>
                                </li>
                                <li class="link">
                                    <a href="pipes/PluralTranslatePipe.html" data-type="entity-link" >PluralTranslatePipe</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});