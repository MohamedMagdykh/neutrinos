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
  selector: 'bh-email_field',
  templateUrl: './email_field.template.html',
  providers: [
    //appendnew_element_providers
  ],
})
export class email_fieldComponent {
  @Input('placeholder')
  public placeholder: any = undefined;
  @Input('readOnly')
  public readOnly: any = false;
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
      this.sd_y5zP13Qpbnot5RAK(bh);
    }
  }

  private registerListeners() {
    let bh = this.__page_injector__
      .get(SDPageCommonService)
      .constructFlowObject(this);

    //append_listeners
  }

  sd_y5zP13Qpbnot5RAK(bh) {
    try {
      bh = this.sd_0wFUjukejsityuoS(bh);
      //appendnew_next_sd_y5zP13Qpbnot5RAK
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_y5zP13Qpbnot5RAK');
    }
  }

  //appendnew_flow_email_fieldComponent_start

  sd_0wFUjukejsityuoS(bh) {
    try {
      bh = this.sd_JisfPeMkz3wrsrNZ(bh);
      //appendnew_next_sd_0wFUjukejsityuoS
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_0wFUjukejsityuoS');
    }
  }

  sd_JisfPeMkz3wrsrNZ(bh) {
    try {
      bh = this.sd_foG00bKyO6StU1AA(bh);
      //appendnew_next_sd_JisfPeMkz3wrsrNZ
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_JisfPeMkz3wrsrNZ');
    }
  }

  sd_foG00bKyO6StU1AA(bh) {
    try {
      const page = this.page;
      const emitValue = (control: FormControl) => {
        bh.pageOutput.outputControl.emit(control);
        return null;
      };
      page.email = new FormControl(this.value, [
        Validators.email,
        Validators.pattern(
          '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$'
        ),
        emitValue,
      ]);
      page.locales.keys.EMAIL;
      //appendnew_next_sd_foG00bKyO6StU1AA
      return bh;
    } catch (e) {
      return this.errorHandler(bh, e, 'sd_foG00bKyO6StU1AA');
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
  //appendnew_flow_email_fieldComponent_Catch
}
