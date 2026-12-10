using OpenTelemetry.Metrics;

const string CORS_POLICY = "_corsPolicy";

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSwaggerGen();
builder.Services.AddControllers();
builder.Services.AddRazorPages();
builder.Services.AddOpenTelemetry()
    .WithMetrics(metrics =>
    {
        metrics.AddPrometheusExporter();

        metrics.AddMeter("Microsoft.AspNetCore.Hosting",
                         "Microsoft.AspNetCore.Server.Kestrel");

        metrics.AddView("http.server.request.duration",
            new ExplicitBucketHistogramConfiguration
            {
                Boundaries = [0,
                    0.005,
                    0.01,
                    0.025,
                    0.05,
                    0.075,
                    0.1,
                    0.25,
                    0.5,
                    0.75,
                    1,
                    2.5,
                    5,
                    7.5,
                    10]
            });
    });

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: CORS_POLICY,
        policy =>
        {
            // test which of these is correct
            policy.WithOrigins("http://localhost:44474");
            policy.AllowAnyMethod();
            policy.AllowCredentials();
            policy.AllowAnyHeader();
            policy.WithExposedHeaders("x-filename");
        });
});

if (builder.Environment.IsProduction())
{
    // In production, the Angular files will be served from this directory
    builder.Services.AddSpaStaticFiles(configuration =>
    {
        configuration.RootPath = "ClientApp/dist";
    });
}

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseDeveloperExceptionPage();
app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.UseCors(CORS_POLICY);

app.MapControllerRoute(
    name: "default",
    pattern: "{controller}/{action=Index}/{id?}");

app.MapRazorPages();

app.MapFallbackToFile("index.html");

app.Run();
