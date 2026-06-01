import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from "@/store/server/settingsApi";

import InputFile from "@/components/common/input/InputFile";
import InputImage from "@/components/common/input/InputImage";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFormik } from "formik";
import { serialize } from "object-to-formdata";
import { ChangeEvent, Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import LoadingPage from "@/components/common/LoadingPage";
import { Input } from "@/components/ui/input";
import { LoaderIcon, PlusIcon, Trash2Icon } from "lucide-react";
import ActionHeader from "@/layouts/ActionHeader";
import { IconPicker } from "@/components/ui/icon-picker";
import { TextEditor } from "@/components/ui/text-editor";
import { t } from "i18next";
import { encodeBase64 } from "@/lib/utils";

export default function AdvancedSettings() {
  const { isLoading, data } = useGetSettingsQuery("");

  if (isLoading) return <LoadingPage />;

  return <AdvancedSettingsForm data={data} />;
}

const colSpan = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  5: "col-span-5",
  6: "col-span-6",
  7: "col-span-7",
  8: "col-span-8",
  9: "col-span-9",
  10: "col-span-10",
  11: "col-span-11",
  12: "col-span-12",
} as any;

function AdvancedSettingsForm({ data }: { data: any }) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    i18n: { dir },
  } = useTranslation();

  return (
    <section>
      <div className="relative">
        <ActionHeader
          title={t("settings")}
          action={
            <Button type="submit" disabled={isLoading} form="settings-form">
              {isLoading ? (
                <LoaderIcon className="animate-spin" width={20} />
              ) : (
                <span>{t("save")}</span>
              )}
            </Button>
          }
        />

        <div className="py-6 container">
          <Tabs
            defaultValue={data?.result?.settings?.[0]?.label}
            className="w-full max-w-full"
            dir={dir()}
          >
            <TabsList>
              {data?.result?.settings.map((field: any, index: number) => (
                <TabsTrigger value={field?.label} key={index}>
                  <span>{field?.[t("__label")] || field?.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {data?.result?.settings?.map((field: any, index: number) => (
              <TabContentForm
                setIsLoading={setIsLoading}
                field={field}
                key={index}
              />
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}

const TabContentForm = ({ field, setIsLoading }: any) => {
  const [updateAdvancedSettingsAction] = useUpdateSettingsMutation();

  const { values, handleChange, handleSubmit, setFieldValue } = useFormik({
    initialValues: field?.fields.reduce((acc: any, field: any) => {
      acc[field.key] = field.value;
      return acc;
    }, {}),
    onSubmit: async (values) => {
      setIsLoading(true);

      const formData = serialize(values, {
        indices: true,
        booleansAsIntegers: true,
      });

      await updateAdvancedSettingsAction(formData)
        .unwrap()
        .then((payload) =>
          toast.success(payload.message || t("success-updated"))
        )
        .catch((error) => toast.error(error.data.message || t("error-msg")))
        .finally(() => setIsLoading(false));
    },
  });

  return (
    <>
      <TabsContent value={field?.label}>
        <form onSubmit={handleSubmit} className="space-y-4" id="settings-form">
          {/* All Fields Without Collections */}
          {field?.fields?.filter((item: any) => item?.type !== "collection")
            .length > 0 && (
            <Card>
              <div className="flex justify-between items-center gap-4 p-5 border-b">
                <h3 className="text-lg font-semibold">
                  {field?.[t("__label")]}
                </h3>
              </div>

              <div className="grid grid-cols-6 md:grid-cols-12 gap-4 p-5">
                {field?.fields?.map((item: any) =>
                  ["text", "number", "email"].includes(item?.type) ? (
                    item?.multi_lang ? (
                      <Fragment key={item.key}>
                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label} | {t("ar")}
                          </p>

                          <Input
                            type={item?.type}
                            name={`${item.key}.ar`}
                            value={values?.[item.key]?.ar}
                            onChange={handleChange}
                          />
                        </div>
                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label}
                            {" | "}
                            {t("en")}
                          </p>

                          <Input
                            type={item?.type}
                            name={`${item.key}.en`}
                            value={values?.[item.key]?.en}
                            onChange={handleChange}
                          />
                        </div>
                      </Fragment>
                    ) : (
                      <div
                        className={`form-group ${colSpan[item?.col]}`}
                        key={item.key}
                      >
                        <p className="form-label">
                          {item?.[t("__label")] || item?.label}
                        </p>

                        <Input
                          type={item?.type}
                          name={`${item.key}`}
                          value={values[item.key]}
                          onChange={handleChange}
                        />
                      </div>
                    )
                  ) : item?.type == "textarea" ? (
                    item?.multi_lang ? (
                      <Fragment key={item.key}>
                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label} | {t("ar")}
                          </p>

                          <Textarea
                            name={`${item.key}.ar`}
                            value={values?.[item.key]?.ar}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label}
                            {" | "}
                            {t("en")}
                          </p>

                          <Textarea
                            name={`${item.key}.en`}
                            value={values?.[item.key]?.en}
                            onChange={handleChange}
                          />
                        </div>
                      </Fragment>
                    ) : (
                      <div
                        className={`form-group ${colSpan[item?.col]}`}
                        key={item.key}
                      >
                        <p className="form-label">
                          {item?.[t("__label")] || item?.label}
                        </p>

                        <Textarea
                          name={item.key}
                          value={values[item.key]}
                          onChange={handleChange}
                        />
                      </div>
                    )
                  ) : item?.type == "editor" ? (
                    item?.multi_lang ? (
                      <Fragment key={item.key}>
                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label} | {t("ar")}
                          </p>

                          <TextEditor
                            value={values?.[item.key]?.ar}
                            onChange={(value) => {
                              setFieldValue(
                                `${item.key}.ar`,
                                encodeBase64(value)
                              );
                            }}
                          />
                        </div>
                        <div className={`form-group ${colSpan[item?.col]}`}>
                          <p className="form-label">
                            {item?.[t("__label")] || item?.label}
                            {" | "}
                            {t("en")}
                          </p>

                          <TextEditor
                            value={values?.[item.key]?.en}
                            onChange={(value) => {
                              setFieldValue(
                                `${item.key}.en`,
                                encodeBase64(value)
                              );
                            }}
                          />
                        </div>
                      </Fragment>
                    ) : (
                      <div
                        className={`form-group ${colSpan[item?.col]}`}
                        key={item.key}
                      >
                        <p className="form-label">
                          {item?.[t("__label")] || item?.label}
                        </p>

                        <TextEditor
                          value={values[item.key]}
                          onChange={(value) => {
                            setFieldValue(item.key, encodeBase64(value));
                          }}
                        />
                      </div>
                    )
                  ) : item?.type == "collection" ? null : (
                    <div
                      className={`form-group ${colSpan[item?.col]}`}
                      key={item.key}
                    >
                      <p className="form-label">
                        {item?.[t("__label")] || item?.label}
                      </p>

                      {item?.type == "boolean" ? (
                        <input
                          type="checkbox"
                          name={item.key}
                          value={values[item.key]}
                          checked={!!values[item.key]}
                          true-value={1}
                          false-value={0}
                          onChange={(event: ChangeEvent<HTMLInputElement>) => {
                            const { checked } = event.target;
                            setFieldValue(item.key, checked ? true : false);
                          }}
                          className="form-checkbox w-5 h-5 rounded-full"
                        />
                      ) : item?.type == "file" ? (
                        <InputFile
                          onValueChange={function (params) {
                            setFieldValue(item.key, params);
                          }}
                          defaultValue={item?.value}
                        />
                      ) : ["image", "media"].includes(item?.type) ? (
                        <div>
                          <InputImage
                            name={item.key}
                            onChange={(params) => {
                              setFieldValue(item.key, params);
                            }}
                            acceptVideo={item?.type === "media"}
                            defValue={item?.value}
                            className="w-full h-auto max-w-96"
                          />
                        </div>
                      ) : null}
                    </div>
                  )
                )}
              </div>
            </Card>
          )}

          {/* For Collections Items */}
          {field?.fields?.map(
            (item: any, index: number) =>
              item?.type == "collection" && (
                <Card key={index}>
                  <div className="flex justify-between items-center gap-4 p-5 border-b">
                    <h3 className="text-lg font-semibold">
                      {field?.[t("__label")]} - {item?.[t("__label")]} (
                      {values?.[item.key]?.length || 0})
                    </h3>

                    <Button
                      type="button"
                      className="shrink-0"
                      onClick={() => {
                        setFieldValue(
                          item.key,
                          values[item.key] ? [...values[item.key], {}] : [{}]
                        );

                        toast.success(t("item-added-successfully"));
                      }}
                    >
                      <span>{t("add-new-item")}</span>

                      <PlusIcon />
                    </Button>
                  </div>

                  <div className="p-5">
                    {values?.[item.key]?.map((_: any, subIndex: number) => (
                      <div
                        key={`${item.key}.${subIndex}`}
                        className="col-span-full border rounded-lg mb-4 last:mb-0"
                      >
                        <div className="bg-muted border-b p-5 flex items-center justify-between gap-4">
                          <h4 className="text-lg font-semibold">
                            {item?.[t("__label")] || item?.label} (
                            {subIndex + 1})
                          </h4>

                          <Button
                            type="button"
                            variant="destructive"
                            className="shrink-0"
                            size={"icon"}
                            onClick={() => {
                              const newValues = [...values[item.key]];
                              setFieldValue(
                                item.key,
                                newValues.filter((_, i) => i !== subIndex)
                              );
                            }}
                          >
                            <Trash2Icon className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="p-4 grid grid-cols-2 gap-4">
                          {item.fields?.map((subField: any) =>
                            subField?.type == "icon" ? (
                              <div
                                key={`${item.key}.${subIndex}.${subField.key}`}
                                className="col-span-full flex items-end gap-2"
                              >
                                <div className="form-group flex-1">
                                  <p className="form-label">
                                    {subField?.[t("__label")] ||
                                      subField?.label}
                                  </p>

                                  <IconPicker
                                    value={
                                      values[item.key][subIndex][
                                        subField.key
                                      ] || ""
                                    }
                                    onChange={(val) => {
                                      setFieldValue(
                                        `${item.key}.${subIndex}.${subField.key}`,
                                        val
                                      );
                                    }}
                                  />
                                </div>
                              </div>
                            ) : item?.type == "textarea" ? (
                              subField?.multi_lang ? (
                                <Fragment key={item.key}>
                                  <div
                                    className={`form-group ${
                                      colSpan[item?.col]
                                    }`}
                                  >
                                    <p className="form-label">
                                      {item?.[t("__label")] || item?.label} |{" "}
                                      {t("ar")}
                                    </p>

                                    <Textarea
                                      name={`${item.key}.${subIndex}.${subField.key}.ar`}
                                      value={
                                        values[item.key][subIndex][subField.key]
                                          ?.ar || ""
                                      }
                                      onChange={handleChange}
                                    />
                                  </div>

                                  <div
                                    className={`form-group ${
                                      colSpan[item?.col]
                                    }`}
                                  >
                                    <p className="form-label">
                                      {item?.[t("__label")] || item?.label}
                                      {" | "}
                                      {t("en")}
                                    </p>

                                    <Textarea
                                      name={`${item.key}.${subIndex}.${subField.key}.en`}
                                      value={
                                        values[item.key][subIndex][subField.key]
                                          ?.en || ""
                                      }
                                      onChange={handleChange}
                                    />
                                  </div>
                                </Fragment>
                              ) : (
                                <div
                                  className={`form-group ${colSpan[item?.col]}`}
                                  key={item.key}
                                >
                                  <p className="form-label">
                                    {item?.[t("__label")] || item?.label}
                                  </p>

                                  <Textarea
                                    name={`${item.key}.${subIndex}.${subField.key}`}
                                    value={
                                      values[item.key][subIndex][
                                        subField.key
                                      ] || ""
                                    }
                                    onChange={handleChange}
                                  />
                                </div>
                              )
                            ) : subField?.type == "image" ? (
                              <div
                                key={`${item.key}.${subIndex}.${subField.key}`}
                                className={`form-group ${colSpan[item?.col]}`}
                              >
                                <p className="form-label">
                                  {item?.[t("__label")] || item?.label}
                                </p>

                                <InputImage
                                  name={`${item.key}.${subIndex}.${subField.key}`}
                                  onChange={(val) => {
                                    setFieldValue(
                                      `${item.key}.${subIndex}.${subField.key}`,
                                      val
                                    );
                                  }}
                                  defValue={
                                    values[item.key][subIndex][subField.key] ||
                                    ""
                                  }
                                  className="w-full h-auto max-w-96"
                                />
                              </div>
                            ) : (
                              <div
                                key={`${item.key}.${subIndex}.${subField.key}`}
                                className="col-span-full flex items-end gap-2"
                              >
                                {item?.multi_lang ? (
                                  <>
                                    <div className={"form-group flex-1"}>
                                      <p className="form-label">
                                        {subField?.[t("__label")] ||
                                          subField?.label}{" "}
                                        | {t("ar")}
                                      </p>

                                      <Input
                                        type={item?.type}
                                        name={`${item.key}.${subIndex}.${subField.key}.ar`}
                                        value={
                                          values[item.key][subIndex][
                                            subField.key
                                          ]?.ar || ""
                                        }
                                        onChange={handleChange}
                                      />
                                    </div>

                                    <div className="form-group flex-1">
                                      <p className="form-label">
                                        {subField?.[t("__label")] ||
                                          subField?.label}{" "}
                                        | {t("en")}
                                      </p>

                                      <Input
                                        type={item?.type}
                                        name={`${item.key}.${subIndex}.${subField.key}.en`}
                                        value={
                                          values[item.key][subIndex][
                                            subField.key
                                          ]?.en || ""
                                        }
                                        onChange={handleChange}
                                      />
                                    </div>
                                  </>
                                ) : (
                                  <div className="form-group flex-1">
                                    <p className="form-label">
                                      {subField?.[t("__label")] ||
                                        subField?.label}
                                    </p>

                                    <Input
                                      type={item?.type}
                                      name={`${item.key}.${subIndex}.${subField.key}`}
                                      value={
                                        values[item.key][subIndex][
                                          subField.key
                                        ] || ""
                                      }
                                      onChange={handleChange}
                                    />
                                  </div>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )
          )}
        </form>
      </TabsContent>
    </>
  );
};
