import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./server/authApi";
import { setupListeners } from "@reduxjs/toolkit/query";
import { userSlice } from "./reducer/auth";
import { appSlice } from "./reducer/appSlice";
import { usersApi } from "./server/usersApi";
import { userApi } from "./server/userApi";
import { mainApi } from "./server/mainApi";
import { servicesApi } from "./server/servicesApi";
import { settingsApi } from "./server/settingsApi";
import { faqsApi } from "./server/faqsApi";
import { reviewsApi } from "./server/reviewsApi";
import { teamApi } from "./server/teamApi";
import { contactMessagesApi } from "./server/contactMessagesApi";
import { slidesApi } from "./server/slidesApi";
import { galleryTypesApi } from "./server/galleryTypesApi";
import { galleryItemsApi } from "./server/galleryItemsApi";
import { vacanciesApi } from "./server/vacanciesApi";
import { jobApplicationsApi } from "./server/jobApplicationsApi";

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    app: appSlice.reducer,

    mainApi: mainApi.reducer,
    authApi: authApi.reducer,
    userApi: userApi.reducer,
    usersApi: usersApi.reducer,
    servicesApi: servicesApi.reducer,
    settingsApi: settingsApi.reducer,
    faqsApi: faqsApi.reducer,
    reviewsApi: reviewsApi.reducer,
    teamApi: teamApi.reducer,
    contactMessagesApi: contactMessagesApi.reducer,
    slidesApi: slidesApi.reducer,
    galleryTypesApi: galleryTypesApi.reducer,
    galleryItemsApi: galleryItemsApi.reducer,
    vacanciesApi: vacanciesApi.reducer,
    jobApplicationsApi: jobApplicationsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      userApi.middleware,
      mainApi.middleware,
      usersApi.middleware,
      servicesApi.middleware,
      settingsApi.middleware,
      faqsApi.middleware,
      reviewsApi.middleware,
      teamApi.middleware,
      contactMessagesApi.middleware,
      slidesApi.middleware,
      galleryTypesApi.middleware,
      galleryItemsApi.middleware,
      vacanciesApi.middleware,
      jobApplicationsApi.middleware
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
