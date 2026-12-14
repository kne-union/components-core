import * as reactFormAntd from "@kne/react-form-antd";
import {
    DatePicker as ReactDatePicker,
    DatePickerToday as ReactDatePickerToday,
    Input as ReactInput,
    InputNumber as ReactInputNumber,
    Select as ReactSelect,
    TextArea as ReactTextArea,
    TimePicker as ReactTimePicker,
    TreeSelect as ReactTreeSelect,
    Rate,
    Switch,
    Slider,
} from "@kne/react-form-antd";
import Form from "./Form";
import {useIntl} from '@kne/react-intl';
import {forwardRef} from "react";
import FormItem from "./FormItem";
import style from "./style.module.scss";
import SuperSelectField, {
    SuperSelectTableList as SuperSelectTableListField,
    SuperSelectUser as SuperSelectUserField,
    SuperSelectTree as SuperSelectTreeField
} from "./fields/SuperSelect";
import {
    SelectAddress as AddressSelect,
    AddressInput as AddressInputField,
    SelectFunction as FunctionSelect,
    SelectIndustry as IndustrySelect,
} from "./fields/SuperSelectPlus";
import Cascader from "./fields/Cascader";
import MoneyInput from "./fields/MoneyInput";
import PhoneNumber from "./fields/PhoneNumber";
import Upload from "./fields/Upload";
import Avatar from "./fields/Avatar";
import SalaryInput from "./fields/SalaryInput";
import InputUpperCaseField from "./fields/InputUpperCase";
import TypeDateRangePicker from "./fields/TypeDateRangePicker";
import Text from "./fields/Text";
import ErrorTip from "./ErrorTip";
import withLocale from './withLocale';

const copyComponentStatics = (source, target, exclude = ["$$typeof", "render", "field"]) => {
    if (source == null || target == null) {
        return target;
    }
    Object.keys(source)
        .filter((key) => exclude.indexOf(key) === -1)
        .forEach((key) => {
            target[key] = source[key];
        });
    return target;
};

const withInputDefaultPlaceholder = (WrappedComponent) => {
    if (WrappedComponent == null) {
        return WrappedComponent;
    }
    const TargetComponent = withLocale(forwardRef(({placeholder, label, ...props}, ref) => {
        const {formatMessage} = useIntl();

        return <WrappedComponent
            {...props}
            ref={ref}
            label={label}
            placeholder={placeholder || formatMessage({id: 'defaultInputPlaceholder'}, {label})}
        />;
    }));
    copyComponentStatics(WrappedComponent, TargetComponent);

    return TargetComponent;
};

const withTextAreaDefaultPlaceholder = (WrappedComponent) => withLocale(({placeholder, label, className, ...props}) => {
    const {formatMessage} = useIntl();
    return <div className={style["textarea-wrapped-component"]}>
        <WrappedComponent
            {...props}
            label={label}
            placeholder={placeholder || formatMessage({id: 'defaultInputPlaceholder'}, {label})}
        />
    </div>;
});

const withSelectDefaultPlaceholder = (WrappedComponent) => {
    if (WrappedComponent == null) {
        return WrappedComponent;
    }
    const TargetComponent = withLocale(forwardRef(({placeholder, label, ...props}, ref) => {
        const {formatMessage} = useIntl();
        return <WrappedComponent
            {...props}
            ref={ref}
            label={label}
            placeholder={placeholder || formatMessage({id: 'defaultSelectPlaceholder'}, {label})}
        />;
    }));

    copyComponentStatics(WrappedComponent, TargetComponent);

    return TargetComponent;
};

export {default as ErrorTip} from "./ErrorTip";

export {default as FormItem} from "./FormItem";

export const SuperSelect = withSelectDefaultPlaceholder(SuperSelectField);
export const SuperSelectTableList = withSelectDefaultPlaceholder(SuperSelectTableListField);
export const SuperSelectUser = withSelectDefaultPlaceholder(SuperSelectUserField);

export const SuperSelectTree = withSelectDefaultPlaceholder(SuperSelectTreeField);

export {AddressSelect};
export const AddressInput = withSelectDefaultPlaceholder(AddressInputField);

export {
    Cascader,
    FunctionSelect,
    IndustrySelect,
    MoneyInput,
    PhoneNumber,
    Upload,
    Avatar,
    SalaryInput,
    Text,
    Rate,
    Switch,
    Slider,
    TypeDateRangePicker,
};
export const InputUpperCase = withInputDefaultPlaceholder(InputUpperCaseField);
export const Input = withInputDefaultPlaceholder(ReactInput);
if (ReactInput?.Password) {
    Input.Password = withInputDefaultPlaceholder(ReactInput.Password);
}

export const TextArea = withTextAreaDefaultPlaceholder(ReactTextArea);

export const Select = withSelectDefaultPlaceholder(ReactSelect);

export const InputNumber = withInputDefaultPlaceholder(ReactInputNumber);

export const TreeSelect = withSelectDefaultPlaceholder(ReactTreeSelect);

export const TimePicker = withSelectDefaultPlaceholder(ReactTimePicker);

if (ReactTimePicker?.RangePicker) {
    TimePicker.RangePicker = withSelectDefaultPlaceholder(ReactTimePicker.RangePicker);
}

export const DatePicker = withSelectDefaultPlaceholder(ReactDatePicker);

if (ReactDatePicker?.MonthPicker) {
    DatePicker.MonthPicker = withSelectDefaultPlaceholder(ReactDatePicker.MonthPicker);
}

if (ReactDatePicker?.RangePicker) {
    DatePicker.RangePicker = withSelectDefaultPlaceholder(ReactDatePicker.RangePicker);
}

if (ReactDatePicker?.WeekPicker) {
    DatePicker.WeekPicker = withSelectDefaultPlaceholder(ReactDatePicker.WeekPicker);
}

export const DatePickerToday = withLocale(({
                                    placeholder, label, soFarText, ...props
                                }) => {
    const {formatMessage} = useIntl();
    return (<ReactDatePickerToday
        {...props}
        label={label}
        placeholder={placeholder || [formatMessage({id: "startDate"}), formatMessage({id: "endDate"}),]}
        soFarText={soFarText || formatMessage({id: "soFarText"})}
    />);
});

export {Form};

export const formModule = Object.assign({}, reactFormAntd, {
    Input,
    InputUpperCase,
    TextArea,
    Select,
    InputNumber,
    TreeSelect,
    TimePicker,
    DatePicker,
    DatePickerToday,
    Form,
    FormItem,
    SuperSelect,
    SuperSelectTableList,
    SuperSelectUser,
    SuperSelectTree,
    AddressSelect,
    AddressInput,
    MoneyInput,
    PhoneNumber,
    Cascader,
    FunctionSelect,
    IndustrySelect,
    TypeDateRangePicker,
    Upload,
    Avatar,
    SalaryInput,
    Text,
    Rate,
    Switch,
    Slider,
    ErrorTip,
});
