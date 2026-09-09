FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY backend/DigitalGuardian.slnx backend/
COPY backend/src/ backend/src/
COPY backend/tests/ backend/tests/

RUN dotnet restore backend/DigitalGuardian.slnx
RUN dotnet publish backend/src/DigitalGuardian.Api/DigitalGuardian.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "DigitalGuardian.Api.dll"]
