<template>
  <v-card>
    <div class="ma-8 d-flex flex-row">
      <v-tabs v-model="tab" color="primary" direction="vertical">
        <v-tab text="My Profile" value="option-1"></v-tab>
        <v-tab text="Legion Details" value="option-2"></v-tab>
        <v-tab text="Delete Account" value="option-3"></v-tab>
      </v-tabs>

      <v-tabs-window v-model="tab" class="ml-6 w-100">
        <v-tabs-window-item value="option-1">
          <v-card flat class="border-sm">
            <v-container class="ma-0">
              <v-row no-gutters>
                <v-col cols="4">
                  <v-sheet class="pa-2 ma-2 d-flex align-center ga-3">
                    <v-avatar size="100">
                      <v-img alt="John" src="https://cdn.vuetifyjs.com/images/john.jpg"></v-img>
                    </v-avatar>
                    <div>
                      <div class="text-h6">John Adams</div>
                      <div
                        class="text-subtitle-2 text-grey-lighten-1"
                      >Legion in Our Lady of good health</div>
                    </div>
                  </v-sheet>
                </v-col>
                <v-col cols="2" offset="6">
                  <v-sheet class="pa-2 ma-2">
                    <v-btn
                      variant="outlined"
                      class="border-sm"
                      append-icon="mdi-pencil-outline"
                    >Edit</v-btn>
                  </v-sheet>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
          <v-card flat class="border-sm mt-5">
            <v-container class="ma-0">
              <v-row no-gutters class="pa-2 ma-2">
                <v-col cols="4">
                  <v-sheet>
                    <div class="text-h6">Personal Information</div>
                  </v-sheet>
                </v-col>
                <v-col cols="2" offset="6">
                  <v-sheet class="pa-2 ma-2">
                    <v-btn
                      variant="outlined"
                      class="border-sm"
                      append-icon="mdi-pencil-outline"
                    >Edit</v-btn>
                  </v-sheet>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">First Name</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Jack</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Last Name</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Adams</div>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Email Address</div>
                      <div class="text-subtitle-2 text-grey-darken-1">antojaslin1405@gmail.com</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Phone</div>
                      <div class="text-subtitle-2 text-grey-darken-1">(213) 555-1234</div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
          <v-card flat class="border-sm mt-5">
            <v-container class="ma-0">
              <v-row no-gutters class="pa-2 ma-2">
                <v-col cols="4">
                  <v-sheet>
                    <div class="text-h6">Address</div>
                  </v-sheet>
                </v-col>
                <v-col cols="2" offset="6">
                  <v-sheet class="pa-2 ma-2">
                    <v-btn
                      variant="outlined"
                      class="border-sm"
                      append-icon="mdi-pencil-outline"
                    >Edit</v-btn>
                  </v-sheet>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Country</div>
                      <div class="text-subtitle-2 text-grey-darken-1">India</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">State</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Tamilnadu</div>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">City</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Chennai</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Address1</div>
                      <div class="text-subtitle-2 text-grey-darken-1">No 81A, 3rd Main Road</div>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Address 2</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Ayyavu Nagar, Maduravoyal</div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item value="option-2">
          <v-card flat class="border-sm mt-5">
            <v-container class="ma-0">
              <v-row no-gutters class="pa-2 ma-2">
                <v-col cols="4">
                  <v-sheet>
                    <div class="text-h6">Parish Details</div>
                  </v-sheet>
                </v-col>
                <v-col cols="2" offset="6">
                  <v-sheet class="pa-2 ma-2">
                    <v-btn
                      variant="outlined"
                      class="border-sm"
                      append-icon="mdi-pencil-outline"
                    >Edit</v-btn>
                  </v-sheet>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Parish</div>
                      <div class="text-subtitle-2 text-grey-darken-1">St. Antony's Church</div>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Parish Priest</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Fr. Andrew Dominic</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Assistant Parish Priest</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Fr. Martin</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Diocese</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Chennai</div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
          <v-card flat class="border-sm mt-5">
            <v-container class="ma-0">
              <v-row no-gutters class="pa-2 ma-2">
                <v-col cols="4">
                  <v-sheet>
                    <div class="text-h6">Legio Details</div>
                  </v-sheet>
                </v-col>
                <v-col cols="2" offset="6">
                  <v-sheet class="pa-2 ma-2">
                    <v-btn
                      variant="outlined"
                      class="border-sm"
                      append-icon="mdi-pencil-outline"
                    >Edit</v-btn>
                  </v-sheet>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Name</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Our Lady of Happiness</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">President Name</div>
                      <div class="text-subtitle-2 text-grey-darken-1">Ms. Saba</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Place</div>
                      <div class="text-subtitle-2 text-grey-darken-1">St. Antony's Church, Maduravoyal</div>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Joint Executive Board</div>
                      <div class="text-subtitle-2 text-grey-darken-1">St. Our Lady of Pilar Comitsium</div>
                    </v-col>
                    <v-col cols="4">
                      <div class="text-subtitle-2 text-grey-lighten-1">Place</div>
                      <div class="text-subtitle-2 text-grey-darken-1">St. Antony's Church, Maduravoyal</div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </v-tabs-window-item>

        <v-tabs-window-item value="option-3">
          <v-card flat>
            <v-card-text>
              <p>Fusce a quam. Phasellus nec sem in justo pellentesque facilisis. Nam eget dui. Proin viverra, ligula sit amet ultrices semper, ligula arcu tristique sapien, a accumsan nisi mauris ac eros. In dui magna, posuere eget, vestibulum et, tempor auctor, justo.</p>

              <p
                class="mb-0"
              >Cras sagittis. Phasellus nec sem in justo pellentesque facilisis. Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nam at tortor in tellus interdum sagittis.</p>
            </v-card-text>
          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </div>
  </v-card>
</template>
<style>
.v-card,
.text-h6,
.text-subtitle-2 {
  font-family: "Poppins", sans-serif !important;
  font-weight: 400;
  font-style: normal;
}
</style>
<script setup>
import { ref } from "vue";

const tab = ref("option-1");
</script>