// _neu_generated_code__dont_modify_directly_
/*DEFAULT GENERATED TEMPLATE. DO NOT CHANGE CLASS NAME*/
//CORE_REFERENCE_IMPORTS
//append_imports_start

import {
  Component,
  EventEmitter,
  Injector,
  Input,
  Output,
} from '@angular/core'; //_splitter_
import { FormBuilder, FormControl, Validators } from '@angular/forms'; //_splitter_
import { SDPageCommonService } from 'app/n-services/sd-page-common.service'; //_splitter_
import { SDBaseService } from 'app/n-services/SDBaseService'; //_splitter_
import { NeuServiceInvokerService } from 'app/n-services/service-caller.service'; //_splitter_
//append_imports_end

@Component({
  selector: 'bh-password_field',
  templateUrl: './password_field.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class password_fieldComponent {
  @Input('placeholder')
  public placeholder: any = undefined;
  @Input('required')
  public required: any = false;
  @Input('value')
  public value: any = undefined;
  @Output('outputControl')
  public outputControl: any = new EventEmitter<any>();
  page: any = { dep: {} };
  constructor(
    private __page_injector__: Injector,
    private sdService: SDBaseService,
    public __serviceInvoker__: NeuServiceInvokerService
  ) {
    this.__page_injector__.get(SDPageCommonService).addPageDefaults(this.page);
    this.registerListeners();
    this.page.dep.FormBuilder = this.__page_injector__.get(FormBuilder); //FormBuilder
    //appendnew_element_inject
  }

  ngOnInit() {
    const bh: any = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);
    {
      this.sd_qebGwGVmmIlY9HKk(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_qebGwGVmmIlY9HKk(bh) {
    try {
      bh = this.sd_RlLZQ5IIjPDhjOLr(bh);
      //appendnew_next_sd_qebGwGVmmIlY9HKk
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_qebGwGVmmIlY9HKk');
    }
  }

  //appendnew_flow_password_fieldComponent_start

  sd_RlLZQ5IIjPDhjOLr(bh) {
    try {
      bh = this.sd_fhi7v7IJf5iLEAG3(bh);
      //appendnew_next_sd_RlLZQ5IIjPDhjOLr
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_RlLZQ5IIjPDhjOLr');
    }
  }

  sd_fhi7v7IJf5iLEAG3(bh) {
    try {
      bh = this.valdiation(bh);
      //appendnew_next_sd_fhi7v7IJf5iLEAG3
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_fhi7v7IJf5iLEAG3');
    }
  }

  valdiation(bh) {
    try {
      const page = this.page;
      const emitValue = (control: FormControl) => {
        bh.pageOutput.outputControl.emit(control);
        return null;
      };
      console.log(Validators);
      page.password = new FormControl(this.value, [
        Validators.required,
        emitValue,
      ]);
      page.locales.keys.PASSWORD;
      //appendnew_next_valdiation
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_oW1daHZltbCKAXTt');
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
  //appendnew_flow_password_fieldComponent_Catch
}
