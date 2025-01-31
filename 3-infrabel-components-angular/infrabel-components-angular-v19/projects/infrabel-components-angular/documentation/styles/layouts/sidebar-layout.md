# Sidebar layout

Sidebar layout is commonly used in Infrabel Applications to display a menu as a lefthand sidebar. The main content is centered in the remaining space. On smaller screens, the sidebar will overlap the content when it's opened. If the window size is smaller than a tablet, the sidebar will be hidden, and a classic header with mobile navigation will be displayed instead.

![infrabel-layout-sidebar.png](../../../screenshots/images/Items.png)


![infrabel-layout-sidebar-overlap.png](../../../screenshots/images/Items2.png)

![infrabel-layout-sidebar-collapsed.png](../../../screenshots/images/Items3.png)

# HTML Structure Details

```html
<body>
    <!-- Header Nav -->
    <header class="header-navigation tablet:hidden" >
      ...
    </header>

    <!-- Mobile Nav -->
    <p-sidebar ... styleClass="mobile-navigation" class="tablet:hidden" >
      ...
    </p-sidebar>

    <!-- Sidebar Menu -->  
    <inf-side-menu ... class="max-tablet:hidden" >
    </inf-side-menu>

    <!-- View main container -> Main + Footer -->
    <div class="main-container">

      <!-- Main -->
      <main class="main">
        <section class="section">
          <div class="container">
            ...
          </div>
        </section>
      </main>
      
      <!-- Footer -->
      <footer class="footer-navigation">
        ...
      </footer>
    </div>
</body>
```

## Pay attention to...
- Navigation is composed of 3 elements: **header**, **p-sidebar** and **inf-side-menu**. You can wrap them together in a navigation component.
- _Header_ and _p-sidebar_ have a class ".**tablet:hidden**" (hide them when screen bigger than tablet size)
- _inf-side-menu_ has a class ".**max-tablet-hidden**" (hide when screen is smaller than tablet size)
- Wrap _Main_ and _Footer_ with **div.main-container** element



# Router Outlet

Place the _<router-outler/>_ **into the Main element**

```html
<body>
    <!-- Navigation Part -->
    ...
    
    <div class="main-container">

      <main class="main">

        <router-outlet />

      </main>
      
      <!-- Footer Part-->
      ...
    </div>
</body>
```

---

# Section and Container
Make sur each page's content is wrapped into ".**section**" and ".**container**" elements.
The role of .**section** element is for managing height and vertical spacing between content.
The role of .**container** element is for managing width and horizontal placement of content.

If your content is not too big, you'll see your content and the footer on same screen. When content grows up, the footer will be pushed outside the screen, and you'll need to scroll to reveal it.

```html
<my-component-page>

   <section class="section">
       <div class="container">

         <h1 class="title-h2">My Page title</h1>
         <!-- Place page content here -->

       </div>
   </section>

</my-component-page>
```
### Fullscreen section 
Make a fullscreen section by adding class ".**section--full**" to _section_ element.
You can also vertically center its content by adding ".**flex-center**".
```html
<my-component-page>

   <section class="section section--full flex-center">
       <div class="container">

         <!-- Place page content here -->

       </div>
   </section>

</my-component-page>
```

### Multiple sections 
You can add multiple ".**section**" into _Main_ element. Just make sure it correspond the design needs.

```html
<my-component-page>

  <my-content_#1>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#1>

  <my-content_#2>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#2>

  <my-content_#3>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#3>
  ...

</my-component-page>
```
