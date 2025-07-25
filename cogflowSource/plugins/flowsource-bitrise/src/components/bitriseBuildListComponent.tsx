import { useEffect, useState } from 'react';
import {
  Content,
  Header,
  Page,
  Progress,
  ResponseErrorPanel,
} from '@backstage/core-components';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  IconButton,
} from '@material-ui/core';
import { useApi, discoveryApiRef, identityApiRef } from '@backstage/core-plugin-api';
import { useParams, useNavigate } from 'react-router-dom';
import { Apps } from '@material-ui/icons';


export const bitriseBuildListComponent = () => {

  const { appSlug } = useParams();
  const navigate = useNavigate();

  const discoveryApi = useApi(discoveryApiRef);
  const identityApi = useApi(identityApiRef);

  const [builds, setBuilds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>();

  useEffect(() => {
    const fetchBuilds = async () => {
      try {
        const baseUrl = await discoveryApi.getBaseUrl('flowsource-bitrise');
        const response = await fetch(`${baseUrl}/build/${appSlug}`);
        const data = await response.json();
        setBuilds(data.data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchBuilds();
  }, [discoveryApi,identityApi]);

  if (loading) return <Progress />;
  if (error) return <ResponseErrorPanel error={error} />;

  return (
    <Page themeId="tool">
      <Header
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Bitrise Builds</span>
            <IconButton style={{color: 'white'}} onClick={()=> navigate(-1)}><Apps /></IconButton>
          </div>}
        subtitle="Latest build status from Bitrise"
        pageTitleOverride='BitriseBuilds'
      />
      {/* <Header title="Bitrise Builds" subtitle="Latest build status from Bitrise" /> */}
      <Content>
        <Grid container spacing={3}>
          {builds.map((build: any) => (
            <Grid item xs={12} md={6} lg={4} key={build.slug}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Build #{build.build_number}
                  </Typography>
                  <Chip
                    label={build.status_text}
                    color={
                      build.status === 1
                        ? 'primary'
                        : build.status === 2
                        ? 'secondary'
                        : 'default'
                    }
                    style={{ marginBottom: 8 }}
                  />
                  <Typography variant="body2">
                    Repo: {build.repository?.repo || build.repository_url}
                  </Typography>
                  <Typography variant="body2">
                    Triggered by: {build.triggered_by}
                  </Typography>
                  <Typography variant="body2">
                    Commit: {build.commit_message}
                  </Typography>
                  <Typography variant="body2">
                    Finished at: {build.finished_at}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Content>
    </Page>
  );
};