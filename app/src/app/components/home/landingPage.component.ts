// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { Component, Injector } from '@angular/core'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-landingPage',
  templateUrl: './landingPage.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class landingPageComponent {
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
      this.sd_6b7EJ3cQCWpWrjHi(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_6b7EJ3cQCWpWrjHi(bh) {
    try {
      bh = this.sd_T5O0dXYijs5Ys7Qw(bh);
      //appendnew_next_sd_6b7EJ3cQCWpWrjHi
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_6b7EJ3cQCWpWrjHi');
    }
  }

  sd_4VWPitXgINFc1JL1(...others) {
    let bh: any = {};
    try {
      bh = this.__page_injector__
        .get(SDPageCommonService)
        .constructFlowObject(this);
      bh.input = {};
      bh.local = {};
      //appendnew_next_sd_4VWPitXgINFc1JL1
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_4VWPitXgINFc1JL1');
    }
  }
  //appendnew_flow_landingPageComponent_start

  sd_T5O0dXYijs5Ys7Qw(bh) {
    try {
      //appendnew_next_sd_T5O0dXYijs5Ys7Qw
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_T5O0dXYijs5Ys7Qw');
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
  //appendnew_flow_landingPageComponent_Catch
}
