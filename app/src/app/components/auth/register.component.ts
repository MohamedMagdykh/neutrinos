// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { Validators } from '@angular/forms'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-register',
  templateUrl: './register.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class registerComponent {
  page: any = { dep: {} };
  constructor(
    private __page_injector__: Injector,
    private sdService: SDBaseService,
    public __serviceInvoker__: NeuServiceInvokerService
  ) {
    this.__page_injector__.get(SDPageCommonService).addPageDefaults(this.page);
    this.registerListeners();
    //appendnew_element_inject
  }

  ngOnInit() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    {
      this.sd_wzVm4bDRVh279D0Z(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_wzVm4bDRVh279D0Z(bh) {
    try {
      bh = this.sd_9NDb13l0mMD7GWnn(bh);
      //appendnew_next_sd_wzVm4bDRVh279D0Z
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_wzVm4bDRVh279D0Z');
    }
  }

  initRegisterForm(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      bh = this.sd_ijQwtbOcJyXve4j9(bh);
      //appendnew_next_initRegisterForm
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_u5X0SIYTwtuKpM21');
    }
  }

  setFormControl(
    control: any = undefined,
    controlName: any = undefined,
    ...others
  ) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = { control, controlName };
      bh.local = {};
      bh = this.sd_vxIcYaEApNrVxnJk(bh);
      //appendnew_next_setFormControl
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_4gSXpmDsdDTngcuW');
    }
  }
  //appendnew_flow_registerComponent_start

  sd_9NDb13l0mMD7GWnn(bh) {
    try {
      bh = this.sd_acKx6RJE5TdWKEY3(bh);
      //appendnew_next_sd_9NDb13l0mMD7GWnn
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_9NDb13l0mMD7GWnn');
    }
  }

  sd_acKx6RJE5TdWKEY3(bh) {
    try {
      //appendnew_next_sd_acKx6RJE5TdWKEY3
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_acKx6RJE5TdWKEY3');
    }
  }

  sd_ijQwtbOcJyXve4j9(bh) {
    try {
      const page = this.page;
      page.addRegisterDetails = page.formbuilder.group({
        userId: ['', [Validators.required]],
        mail: ['', [Validators.required]],
        password: ['', [Validators.required]],
      });
      //appendnew_next_sd_ijQwtbOcJyXve4j9
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_ijQwtbOcJyXve4j9');
    }
  }

  sd_vxIcYaEApNrVxnJk(bh) {
    try {
      const page = this.page;
      console.log(page);

      //appendnew_next_sd_vxIcYaEApNrVxnJk
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_vxIcYaEApNrVxnJk');
    }
  }

  //appendnew_node

  ngOnDestroy() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    this.__page_injector__.get(SDPageCommonService).deletePageFromMap(this);
  }

  // error_handler_slot
  private errorHandler(bh, e, src): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    throw e;
  }
  //appendnew_flow_registerComponent_Catch
}
